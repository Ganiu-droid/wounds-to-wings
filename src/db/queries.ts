import crypto from 'node:crypto';
import { and, desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import { activationCodes, chapterProgress, quizAttempts, users } from './schema.ts';
import type {
  ActivationCodeRecord,
  AdminOverviewResponse,
  AdminStudentRecord,
  ChapterStatRecord,
  ProgressResponse,
  QuizAttemptRecord,
  UserProfile,
} from '../types.ts';

function toUserProfile(row: typeof users.$inferSelect): UserProfile {
  return {
    id: row.id,
    uid: row.uid,
    email: row.email,
    displayName: row.displayName,
    role: row.role === 'admin' ? 'admin' : 'student',
    isActivated: row.isActivated || row.role === 'admin',
    activationCodeUsed: row.activationCodeUsed,
    activatedAt: row.activatedAt ? row.activatedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
  };
}

function generateSingleCode(): string {
  // Unambiguous uppercase characters (excludes 0, O, 1, I, L)
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(8);
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i++) {
    part1 += alphabet[bytes[i]! % alphabet.length];
    part2 += alphabet[bytes[i + 4]! % alphabet.length];
  }
  return `SST-${part1}-${part2}`;
}

export function normalizeActivationCode(input: string): string {
  return input.trim().toUpperCase().replaceAll(/\s+/g, '');
}

export async function getOrCreateUser(
  uid: string,
  email: string,
  fallbackName: string,
  grantAdmin: boolean,
): Promise<UserProfile> {
  try {
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    const now = new Date();
    if (existing[0]) {
      const updates: Partial<typeof users.$inferInsert> = {
        email,
        lastSeenAt: now,
      };
      if (!existing[0].displayName && fallbackName) {
        updates.displayName = fallbackName.slice(0, 80);
      }
      if (grantAdmin && existing[0].role !== 'admin') {
        updates.role = 'admin';
        updates.isActivated = true;
        updates.activatedAt = existing[0].activatedAt ?? now;
      }
      const [updated] = await db
        .update(users)
        .set(updates)
        .where(eq(users.id, existing[0].id))
        .returning();
      return toUserProfile(updated!);
    }

    const [created] = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName: fallbackName.slice(0, 80),
        role: grantAdmin ? 'admin' : 'student',
        isActivated: grantAdmin,
        activatedAt: grantAdmin ? now : null,
        lastSeenAt: now,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          lastSeenAt: now,
        },
      })
      .returning();
    return toUserProfile(created!);
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Database operation failed. Please try again later.', { cause: error });
  }
}

export async function updateUserDisplayName(userId: number, displayName: string): Promise<UserProfile> {
  try {
    const [updated] = await db
      .update(users)
      .set({ displayName: displayName.slice(0, 80) })
      .where(eq(users.id, userId))
      .returning();
    if (!updated) {
      throw new Error('Account not found.');
    }
    return toUserProfile(updated);
  } catch (error) {
    if (error instanceof Error && error.message === 'Account not found.') {
      throw error;
    }
    console.error('Failed to update display name:', error);
    throw new Error('Could not save your name right now.', { cause: error });
  }
}

export async function redeemActivationCode(
  userId: number,
  email: string,
  rawCode: string,
): Promise<{ status: 'activated' | 'already_activated' | 'invalid' | 'used'; user?: UserProfile }> {
  const code = normalizeActivationCode(rawCode);
  if (!/^SST-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) {
    return { status: 'invalid' };
  }

  try {
    return await db.transaction(async (tx) => {
      const [currentUser] = await tx.select().from(users).where(eq(users.id, userId)).limit(1);
      if (!currentUser) {
        return { status: 'invalid' };
      }
      if (currentUser.isActivated || currentUser.role === 'admin') {
        return { status: 'already_activated', user: toUserProfile(currentUser) };
      }

      const [existingCode] = await tx
        .select()
        .from(activationCodes)
        .where(eq(activationCodes.code, code))
        .limit(1);
      if (!existingCode) {
        return { status: 'invalid' };
      }
      if (existingCode.isUsed) {
        return { status: 'used' };
      }

      const now = new Date();
      const [claimed] = await tx
        .update(activationCodes)
        .set({
          isUsed: true,
          usedByUserId: userId,
          usedByEmail: email,
          usedAt: now,
        })
        .where(and(eq(activationCodes.id, existingCode.id), eq(activationCodes.isUsed, false)))
        .returning();

      if (!claimed) {
        return { status: 'used' };
      }

      const [updatedUser] = await tx
        .update(users)
        .set({
          isActivated: true,
          activationCodeUsed: code,
          activatedAt: now,
        })
        .where(eq(users.id, userId))
        .returning();

      return { status: 'activated', user: toUserProfile(updatedUser!) };
    });
  } catch (error) {
    console.error('Activation code redemption failed:', error);
    throw new Error('Could not verify activation code right now. Please try again.', { cause: error });
  }
}

export async function getUserProgress(userId: number): Promise<ProgressResponse> {
  try {
    const attemptRows = await db
      .select()
      .from(quizAttempts)
      .where(eq(quizAttempts.userId, userId))
      .orderBy(desc(quizAttempts.createdAt))
      .limit(200);

    const chapterRows = await db
      .select()
      .from(chapterProgress)
      .where(eq(chapterProgress.userId, userId));

    const attempts: QuizAttemptRecord[] = attemptRows.map((row) => {
      let parsedChapters: number[] = [];
      try {
        const val = JSON.parse(row.chaptersJson);
        if (Array.isArray(val)) {
          parsedChapters = val.filter((n): n is number => typeof n === 'number');
        }
      } catch {
        parsedChapters = [];
      }
      return {
        id: row.id,
        chapters: parsedChapters,
        mode: row.mode === 'JAMB Timed' ? 'JAMB Timed' : 'Untimed',
        correct: row.correct,
        wrong: row.wrong,
        unanswered: row.unanswered,
        total: row.total,
        percentage: row.percentage,
        timeTakenSeconds: row.timeTakenSeconds,
        createdAt: row.createdAt.toISOString(),
      };
    });

    const chapterStats: Record<number, ChapterStatRecord> = {};
    for (const row of chapterRows) {
      chapterStats[row.chapterId] = {
        chapterId: row.chapterId,
        attempts: row.attempts,
        correct: row.correct,
        wrong: row.wrong,
        unanswered: row.unanswered,
      };
    }

    return { attempts, chapterStats };
  } catch (error) {
    console.error('Failed to fetch user progress:', error);
    throw new Error('Could not load your progress report right now.', { cause: error });
  }
}

export interface SaveAttemptInput {
  userId: number;
  chapters: number[];
  mode: 'JAMB Timed' | 'Untimed';
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  percentage: number;
  timeTakenSeconds: number;
  chapterDeltas: Array<{
    chapterId: number;
    correct: number;
    wrong: number;
    unanswered: number;
  }>;
}

export async function saveQuizAttempt(input: SaveAttemptInput): Promise<void> {
  try {
    await db.transaction(async (tx) => {
      await tx.insert(quizAttempts).values({
        userId: input.userId,
        chaptersJson: JSON.stringify(input.chapters),
        mode: input.mode,
        correct: input.correct,
        wrong: input.wrong,
        unanswered: input.unanswered,
        total: input.total,
        percentage: input.percentage,
        timeTakenSeconds: input.timeTakenSeconds,
      });

      const now = new Date();
      for (const delta of input.chapterDeltas) {
        await tx
          .insert(chapterProgress)
          .values({
            userId: input.userId,
            chapterId: delta.chapterId,
            attempts: 1,
            correct: delta.correct,
            wrong: delta.wrong,
            unanswered: delta.unanswered,
            updatedAt: now,
          })
          .onConflictDoUpdate({
            target: [chapterProgress.userId, chapterProgress.chapterId],
            set: {
              attempts: sql`${chapterProgress.attempts} + 1`,
              correct: sql`${chapterProgress.correct} + ${delta.correct}`,
              wrong: sql`${chapterProgress.wrong} + ${delta.wrong}`,
              unanswered: sql`${chapterProgress.unanswered} + ${delta.unanswered}`,
              updatedAt: now,
            },
          });
      }
    });
  } catch (error) {
    console.error('Failed to save quiz attempt:', error);
    throw new Error('Could not save your quiz result right now.', { cause: error });
  }
}

export async function clearUserProgress(userId: number): Promise<void> {
  try {
    await db.transaction(async (tx) => {
      await tx.delete(quizAttempts).where(eq(quizAttempts.userId, userId));
      await tx.delete(chapterProgress).where(eq(chapterProgress.userId, userId));
    });
  } catch (error) {
    console.error('Failed to clear user progress:', error);
    throw new Error('Could not clear your progress history right now.', { cause: error });
  }
}

export async function createActivationCodesBatch(
  adminUserId: number,
  quantity: number,
  note: string,
): Promise<ActivationCodeRecord[]> {
  try {
    const cleanNote = note.trim().slice(0, 120);
    const created: ActivationCodeRecord[] = [];
    let guard = 0;

    while (created.length < quantity && guard < quantity * 5) {
      guard++;
      const candidate = generateSingleCode();
      const inserted = await db
        .insert(activationCodes)
        .values({
          code: candidate,
          note: cleanNote,
          createdByUserId: adminUserId,
        })
        .onConflictDoNothing({ target: activationCodes.code })
        .returning();

      if (inserted[0]) {
        const row = inserted[0];
        created.push({
          id: row.id,
          code: row.code,
          note: row.note,
          isUsed: row.isUsed,
          usedByEmail: row.usedByEmail,
          usedAt: row.usedAt ? row.usedAt.toISOString() : null,
          createdAt: row.createdAt.toISOString(),
        });
      }
    }

    return created;
  } catch (error) {
    console.error('Failed to generate activation codes:', error);
    throw new Error('Could not generate activation codes right now.', { cause: error });
  }
}

export async function deleteUnusedActivationCode(codeId: number): Promise<'deleted' | 'not_found' | 'used'> {
  try {
    const [existing] = await db
      .select()
      .from(activationCodes)
      .where(eq(activationCodes.id, codeId))
      .limit(1);
    if (!existing) return 'not_found';
    if (existing.isUsed) return 'used';

    const deleted = await db
      .delete(activationCodes)
      .where(and(eq(activationCodes.id, codeId), eq(activationCodes.isUsed, false)))
      .returning();

    return deleted[0] ? 'deleted' : 'used';
  } catch (error) {
    console.error('Failed to delete activation code:', error);
    throw new Error('Could not revoke activation code right now.', { cause: error });
  }
}

export async function setStudentActivation(
  studentId: number,
  isActivated: boolean,
): Promise<UserProfile | null> {
  try {
    const [target] = await db.select().from(users).where(eq(users.id, studentId)).limit(1);
    if (!target || target.role === 'admin') return null;

    const [updated] = await db
      .update(users)
      .set({
        isActivated,
        activatedAt: isActivated ? target.activatedAt ?? new Date() : null,
      })
      .where(eq(users.id, studentId))
      .returning();

    return updated ? toUserProfile(updated) : null;
  } catch (error) {
    console.error('Failed to update student activation status:', error);
    throw new Error('Could not update student access right now.', { cause: error });
  }
}

export async function getAdminOverview(): Promise<AdminOverviewResponse> {
  try {
    const codeRows = await db
      .select()
      .from(activationCodes)
      .orderBy(desc(activationCodes.createdAt))
      .limit(500);

    const userRows = await db
      .select()
      .from(users)
      .orderBy(desc(users.createdAt))
      .limit(500);

    const attemptStats = await db
      .select({
        userId: quizAttempts.userId,
        attemptCount: sql<number>`count(*)::int`,
        avgScore: sql<number>`coalesce(round(avg(${quizAttempts.percentage})), 0)::int`,
      })
      .from(quizAttempts)
      .groupBy(quizAttempts.userId);

    const statsMap = new Map<number, { attemptCount: number; avgScore: number }>();
    let totalAttempts = 0;
    for (const s of attemptStats) {
      statsMap.set(s.userId, {
        attemptCount: Number(s.attemptCount),
        avgScore: Number(s.avgScore),
      });
      totalAttempts += Number(s.attemptCount);
    }

    const codes: ActivationCodeRecord[] = codeRows.map((row) => ({
      id: row.id,
      code: row.code,
      note: row.note,
      isUsed: row.isUsed,
      usedByEmail: row.usedByEmail,
      usedAt: row.usedAt ? row.usedAt.toISOString() : null,
      createdAt: row.createdAt.toISOString(),
    }));

    const students: AdminStudentRecord[] = userRows.map((row) => {
      const st = statsMap.get(row.id) ?? { attemptCount: 0, avgScore: 0 };
      return {
        id: row.id,
        email: row.email,
        displayName: row.displayName,
        role: row.role,
        isActivated: row.isActivated || row.role === 'admin',
        activationCodeUsed: row.activationCodeUsed,
        activatedAt: row.activatedAt ? row.activatedAt.toISOString() : null,
        createdAt: row.createdAt.toISOString(),
        lastSeenAt: row.lastSeenAt.toISOString(),
        attemptCount: st.attemptCount,
        averageScore: st.avgScore,
      };
    });

    const studentOnly = students.filter((s) => s.role !== 'admin');

    return {
      metrics: {
        totalCodes: codes.length,
        availableCodes: codes.filter((c) => !c.isUsed).length,
        usedCodes: codes.filter((c) => c.isUsed).length,
        totalStudents: studentOnly.length,
        activatedStudents: studentOnly.filter((s) => s.isActivated).length,
        totalAttempts,
      },
      codes,
      students,
    };
  } catch (error) {
    console.error('Failed to fetch admin overview:', error);
    throw new Error('Could not load admin dashboard right now.', { cause: error });
  }
}
