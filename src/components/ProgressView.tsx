import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { ChapterSummary, ProgressResponse, UserProfile } from '../types.ts';

interface ProgressViewProps {
  user: UserProfile;
  chapters: ChapterSummary[];
  progress: ProgressResponse;
  onNewPractice: () => void;
  onClearHistory: () => Promise<void>;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  user,
  chapters,
  progress,
  onNewPractice,
  onClearHistory,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);

  const { attempts, chapterStats } = progress;
  const totalAttempts = attempts.length;
  const avgScore = totalAttempts
    ? Math.round(attempts.reduce((sum, item) => sum + item.percentage, 0) / totalAttempts)
    : 0;
  const bestScore = totalAttempts ? Math.max(...attempts.map((item) => item.percentage)) : 0;
  const totalQsAnswered = attempts.reduce((sum, item) => sum + item.correct + item.wrong, 0);

  let masteredCount = 0;
  chapters.forEach((ch) => {
    const st = chapterStats[ch.id];
    if (!st) return;
    const answered = st.correct + st.wrong;
    if (answered > 0 && Math.round((st.correct / answered) * 100) >= 70) {
      masteredCount++;
    }
  });

  const handleConfirmClear = async () => {
    setClearing(true);
    try {
      await onClearHistory();
      setConfirmClear(false);
    } finally {
      setClearing(false);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s`;
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

  return (
    <section className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Your Progress Report
          </h1>
          <p className="text-sm text-slate-600">
            Track your saved attempts and chapter mastery across every device.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {totalAttempts > 0 && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear History</span>
            </button>
          )}
          <button
            type="button"
            onClick={onNewPractice}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New Practice</span>
          </button>
        </div>
      </div>

      {confirmClear && (
        <div
          role="alertdialog"
          aria-label="Clear history confirmation"
          className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <p className="text-sm text-rose-900">
            <strong>Clear all quiz history?</strong> This permanently removes your saved attempts and chapter mastery.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="px-3.5 py-2 rounded-lg bg-white border border-rose-300 text-rose-900 text-xs font-semibold hover:bg-rose-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmClear}
              disabled={clearing}
              className="px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-60"
            >
              {clearing ? 'Clearing...' : 'Yes, Clear'}
            </button>
          </div>
        </div>
      )}

      {/* Overall Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Total Attempts</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {totalAttempts}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Average Score</p>
          <p className="text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
            {avgScore}%
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Best Score</p>
          <p className="text-2xl sm:text-3xl font-bold text-amber-600 tabular-nums">
            {bestScore}%
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Questions Answered</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {totalQsAnswered}
          </p>
        </div>
      </div>

      {/* Chapter Mastery Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Chapter Mastery &amp; Attempts
            </h2>
            <p className="text-xs text-slate-500">
              Tracks your cumulative accuracy across all {chapters.length} chapters.
            </p>
          </div>
          <p className="text-xs font-semibold text-emerald-800 tabular-nums">
            {masteredCount} / {chapters.length} mastered (70%+)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((ch) => {
            const st = chapterStats[ch.id] ?? {
              chapterId: ch.id,
              attempts: 0,
              correct: 0,
              wrong: 0,
              unanswered: 0,
            };
            const answered = st.correct + st.wrong;
            const acc = answered > 0 ? Math.round((st.correct / answered) * 100) : 0;
            const barColor =
              acc >= 70 ? 'bg-emerald-700' : acc >= 50 ? 'bg-amber-500' : 'bg-rose-500';
            const labelColor =
              answered === 0
                ? 'text-slate-500'
                : acc >= 70
                  ? 'text-emerald-700'
                  : acc >= 50
                    ? 'text-amber-700'
                    : 'text-rose-700';

            return (
              <div
                key={ch.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-xs font-semibold text-slate-900 truncate"
                    title={ch.title}
                  >
                    Ch. {ch.id}: {ch.title.replace(/^Chapter \d+:\s*/, '')}
                  </span>
                  <span className={`text-xs font-bold tabular-nums shrink-0 ${labelColor}`}>
                    {answered > 0 ? `${acc}%` : 'Not started'}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} rounded-full transition-all duration-300`}
                    style={{ width: `${answered > 0 ? acc : 0}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>Attempts: {st.attempts}</span>
                  <span>
                    Correct: {st.correct}/{answered}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attempt History Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">Previously Attempted Quizzes</h2>
          <p className="text-xs text-slate-500">
            Student: {user.displayName || user.email}
          </p>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Date &amp; Time</th>
                <th className="py-3 px-4">Chapters</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4">Percentage</th>
                <th className="py-3 px-4">Time Taken</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {attempts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 px-4 text-center text-slate-500">
                    No quizzes attempted yet. Start a practice session to save your first report.
                  </td>
                </tr>
              ) : (
                attempts.map((item) => {
                  const chLabel =
                    item.chapters.length === chapters.length
                      ? `All Chapters (1–${chapters.length})`
                      : `Ch. ${item.chapters.join(', ')}`;
                  const pctColor =
                    item.percentage >= 70
                      ? 'text-emerald-700'
                      : item.percentage >= 50
                        ? 'text-amber-700'
                        : 'text-rose-700';

                  return (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 text-slate-700 whitespace-nowrap tabular-nums">
                        {formatDate(item.createdAt)}
                      </td>
                      <td
                        className="py-3 px-4 font-medium text-slate-900 max-w-[220px] truncate"
                        title={chLabel}
                      >
                        {chLabel}
                      </td>
                      <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{item.mode}</td>
                      <td className="py-3 px-4 text-slate-800 whitespace-nowrap font-medium tabular-nums">
                        {item.correct} / {item.total}
                      </td>
                      <td className={`py-3 px-4 whitespace-nowrap font-bold tabular-nums ${pctColor}`}>
                        {item.percentage}%
                      </td>
                      <td className="py-3 px-4 text-slate-600 whitespace-nowrap tabular-nums">
                        {formatTime(item.timeTakenSeconds)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
