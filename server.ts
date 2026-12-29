import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import {
  requireActivated,
  requireAdmin,
  requireAuth,
  type AuthRequest,
} from './src/middleware/auth.ts';
import {
  clearUserProgress,
  createActivationCodesBatch,
  deleteUnusedActivationCode,
  getAdminOverview,
  getUserProgress,
  redeemActivationCode,
  saveQuizAttempt,
  setStudentActivation,
  updateUserDisplayName,
} from './src/db/queries.ts';
import { chaptersData, questionsById, questionsData } from './src/server/content.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WHATSAPP_NUMBER = '08137450840';
const WHATSAPP_INTERNATIONAL = '2348137450840';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Prevent unactivated visitors from fetching the original raw HTML attachment directly
  app.use('/assets/aistudio', (_req, res) => {
    res.status(403).json({ error: 'Direct access to attachment files is disabled.' });
  });

  // Minimal public metadata (no protected CBT questions or summaries)
  app.get('/api/public-config', (_req, res) => {
    res.json({
      tutorialName: 'The Science Square Tutorials',
      novelTitle: 'Wounds to Wings',
      author: 'Samuel Adekoya',
      examLabel: '2027 JAMB UTME',
      whatsappNumber: WHATSAPP_NUMBER,
      whatsappInternational: WHATSAPP_INTERNATIONAL,
      chapterCount: chaptersData.length,
      questionCount: questionsData.length,
    });
  });

  // Current authenticated user profile
  app.get('/api/me', requireAuth, (req: AuthRequest, res) => {
    res.json({ user: req.dbUser });
  });

  // Update display name
  app.patch('/api/me', requireAuth, async (req: AuthRequest, res) => {
    try {
      const rawName = typeof req.body?.displayName === 'string' ? req.body.displayName.trim() : '';
      if (!rawName || rawName.length > 80) {
        res.status(400).json({ error: 'Please enter a valid name (1 to 80 characters).' });
        return;
      }
      const updated = await updateUserDisplayName(req.dbUser!.id, rawName);
      res.json({ user: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save your name.';
      res.status(500).json({ error: message });
    }
  });

  // Redeem single-use WhatsApp activation code
  app.post('/api/activate', requireAuth, async (req: AuthRequest, res) => {
    try {
      const rawCode = typeof req.body?.code === 'string' ? req.body.code : '';
      if (!rawCode.trim()) {
        res.status(400).json({ error: 'Please enter your activation code.' });
        return;
      }

      const result = await redeemActivationCode(req.dbUser!.id, req.dbUser!.email, rawCode);
      if (result.status === 'invalid') {
        res.status(400).json({
          error: 'Activation code not found. Check the format (SST-XXXX-XXXX) or message 08137450840 on WhatsApp.',
        });
        return;
      }
      if (result.status === 'used') {
        res.status(409).json({
          error: 'This activation code has already been used by another student. Each code works only once.',
        });
        return;
      }

      res.json({
        user: result.user,
        alreadyActivated: result.status === 'already_activated',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to verify activation code.';
      res.status(500).json({ error: message });
    }
  });

  // Protected CBT content (NO CODE, NO ACCESS)
  app.get('/api/content', requireAuth, requireActivated, (_req: AuthRequest, res) => {
    res.json({
      chapters: chaptersData,
      questions: questionsData,
    });
  });

  // Student cloud-synced progress
  app.get('/api/progress', requireAuth, requireActivated, async (req: AuthRequest, res) => {
    try {
      const progress = await getUserProgress(req.dbUser!.id);
      res.json(progress);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load progress report.';
      res.status(500).json({ error: message });
    }
  });

  // Save a completed quiz attempt (server grades answers to prevent tampering)
  app.post('/api/attempts', requireAuth, requireActivated, async (req: AuthRequest, res) => {
    try {
      const mode = req.body?.mode === 'JAMB Timed' ? 'JAMB Timed' : req.body?.mode === 'Untimed' ? 'Untimed' : null;
      const rawTime = req.body?.timeTakenSeconds;
      const rawItems = req.body?.items;

      if (!mode || typeof rawTime !== 'number' || !Number.isFinite(rawTime) || rawTime < 0 || rawTime > 86400) {
        res.status(400).json({ error: 'Invalid quiz submission details.' });
        return;
      }
      if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > questionsData.length) {
        res.status(400).json({ error: 'Quiz submission must include valid answered items.' });
        return;
      }

      let correct = 0;
      let wrong = 0;
      let unanswered = 0;
      const seenQuestionIds = new Set<number>();
      const chaptersSet = new Set<number>();
      const chapterDeltaMap = new Map<number, { correct: number; wrong: number; unanswered: number }>();

      for (const item of rawItems) {
        const questionId = Number(item?.questionId);
        const selected = item?.selectedOption === null || item?.selectedOption === undefined ? null : Number(item.selectedOption);
        const question = questionsById.get(questionId);
        if (!question || seenQuestionIds.has(questionId)) {
          res.status(400).json({ error: 'Invalid or duplicate question in quiz submission.' });
          return;
        }
        seenQuestionIds.add(questionId);
        chaptersSet.add(question.c);

        if (!chapterDeltaMap.has(question.c)) {
          chapterDeltaMap.set(question.c, { correct: 0, wrong: 0, unanswered: 0 });
        }
        const delta = chapterDeltaMap.get(question.c)!;

        if (selected === null || !Number.isInteger(selected) || selected < 0 || selected > 3) {
          unanswered++;
          delta.unanswered++;
        } else if (selected === question.a) {
          correct++;
          delta.correct++;
        } else {
          wrong++;
          delta.wrong++;
        }
      }

      const total = seenQuestionIds.size;
      const percentage = Math.round((correct / total) * 100);
      const chapters = Array.from(chaptersSet).sort((a, b) => a - b);
      const chapterDeltas = Array.from(chapterDeltaMap.entries()).map(([chapterId, stats]) => ({
        chapterId,
        ...stats,
      }));

      await saveQuizAttempt({
        userId: req.dbUser!.id,
        chapters,
        mode,
        correct,
        wrong,
        unanswered,
        total,
        percentage,
        timeTakenSeconds: Math.round(rawTime),
        chapterDeltas,
      });

      const updatedProgress = await getUserProgress(req.dbUser!.id);
      res.json({
        summary: { correct, wrong, unanswered, total, percentage },
        progress: updatedProgress,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to save quiz attempt.';
      res.status(500).json({ error: message });
    }
  });

  // Clear authenticated student's own progress history
  app.delete('/api/progress', requireAuth, requireActivated, async (req: AuthRequest, res) => {
    try {
      await clearUserProgress(req.dbUser!.id);
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to clear progress history.';
      res.status(500).json({ error: message });
    }
  });

  // Admin overview (codes + students + metrics)
  app.get('/api/admin/overview', requireAuth, requireAdmin, async (_req: AuthRequest, res) => {
    try {
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load admin overview.';
      res.status(500).json({ error: message });
    }
  });

  // Admin generate activation codes batch
  app.post('/api/admin/codes', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const rawQuantity = Number(req.body?.quantity);
      const note = typeof req.body?.note === 'string' ? req.body.note : '';

      if (!Number.isInteger(rawQuantity) || rawQuantity < 1 || rawQuantity > 100) {
        res.status(400).json({ error: 'Quantity must be a whole number between 1 and 100.' });
        return;
      }

      const codes = await createActivationCodesBatch(req.dbUser!.id, rawQuantity, note);
      res.status(201).json({ codes });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to generate activation codes.';
      res.status(500).json({ error: message });
    }
  });

  // Admin revoke unused activation code
  app.delete('/api/admin/codes/:id', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const codeId = Number(req.params['id']);
      if (!Number.isInteger(codeId) || codeId < 1) {
        res.status(400).json({ error: 'Invalid activation code ID.' });
        return;
      }

      const result = await deleteUnusedActivationCode(codeId);
      if (result === 'not_found') {
        res.status(404).json({ error: 'Activation code not found.' });
        return;
      }
      if (result === 'used') {
        res.status(409).json({ error: 'Cannot delete a code that has already been redeemed.' });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to revoke activation code.';
      res.status(500).json({ error: message });
    }
  });

  // Admin toggle student activation access
  app.patch('/api/admin/students/:id', requireAuth, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const studentId = Number(req.params['id']);
      const isActivated = req.body?.isActivated;
      if (!Number.isInteger(studentId) || studentId < 1 || typeof isActivated !== 'boolean') {
        res.status(400).json({ error: 'Invalid student activation update request.' });
        return;
      }

      const updated = await setStudentActivation(studentId, isActivated);
      if (!updated) {
        res.status(404).json({ error: 'Student account not found or cannot be modified.' });
        return;
      }
      res.json({ student: updated });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to update student access.';
      res.status(500).json({ error: message });
    }
  });

  const isProd = process.env['NODE_ENV'] === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = Number(process.env['PORT'] || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
