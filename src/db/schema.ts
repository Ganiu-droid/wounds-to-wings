import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull().default(''),
  role: text('role').notNull().default('student'),
  isActivated: boolean('is_activated').notNull().default(false),
  activationCodeUsed: text('activation_code_used'),
  activatedAt: timestamp('activated_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  lastSeenAt: timestamp('last_seen_at').defaultNow().notNull(),
});

export const activationCodes = pgTable('activation_codes', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  note: text('note').notNull().default(''),
  isUsed: boolean('is_used').notNull().default(false),
  usedByUserId: integer('used_by_user_id').references(() => users.id, {
    onDelete: 'set null',
  }),
  usedByEmail: text('used_by_email'),
  usedAt: timestamp('used_at'),
  createdByUserId: integer('created_by_user_id').references(() => users.id, {
    onDelete: 'set null',
  }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const quizAttempts = pgTable('quiz_attempts', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  chaptersJson: text('chapters_json').notNull(),
  mode: text('mode').notNull(),
  correct: integer('correct').notNull(),
  wrong: integer('wrong').notNull(),
  unanswered: integer('unanswered').notNull(),
  total: integer('total').notNull(),
  percentage: integer('percentage').notNull(),
  timeTakenSeconds: integer('time_taken_seconds').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const chapterProgress = pgTable(
  'chapter_progress',
  {
    id: serial('id').primaryKey(),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    chapterId: integer('chapter_id').notNull(),
    attempts: integer('attempts').notNull().default(0),
    correct: integer('correct').notNull().default(0),
    wrong: integer('wrong').notNull().default(0),
    unanswered: integer('unanswered').notNull().default(0),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('chapter_progress_user_chapter_idx').on(table.userId, table.chapterId),
  ],
);

export const usersRelations = relations(users, ({ many }) => ({
  attempts: many(quizAttempts),
  chapterStats: many(chapterProgress),
}));

export const quizAttemptsRelations = relations(quizAttempts, ({ one }) => ({
  user: one(users, {
    fields: [quizAttempts.userId],
    references: [users.id],
  }),
}));

export const chapterProgressRelations = relations(chapterProgress, ({ one }) => ({
  user: one(users, {
    fields: [chapterProgress.userId],
    references: [users.id],
  }),
}));
