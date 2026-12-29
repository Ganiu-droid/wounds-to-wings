import React, { useState } from 'react';
import type { QuizQuestion } from '../types.ts';

interface ResultsViewProps {
  questions: QuizQuestion[];
  userAnswers: Record<number, number>;
  elapsedSeconds: number;
  whatsappNumber: string;
  onStartNew: () => void;
  onRetake: () => void;
  onViewProgress: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const ResultsView: React.FC<ResultsViewProps> = ({
  questions,
  userAnswers,
  elapsedSeconds,
  whatsappNumber,
  onStartNew,
  onRetake,
  onViewProgress,
}) => {
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  questions.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    if (chosen === undefined) unanswered++;
    else if (chosen === q.a) correct++;
    else wrong++;
  });

  const percentage = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;

  const filteredItems = questions
    .map((q, idx) => ({ q, idx, chosen: userAnswers[idx] }))
    .filter(({ q, chosen }) => {
      if (filter === 'correct') return chosen === q.a;
      if (filter === 'wrong') return chosen !== q.a;
      return true;
    });

  return (
    <section className="space-y-6">
      <div className="bg-emerald-950 text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-amber-300">
              The Science Square Tutorials · CBT Report
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Practice Complete</h1>
            <p className="text-sm text-emerald-100/90">
              Your result has been saved to your account. Contact us for intensive JAMB tutorials:{' '}
              <strong className="font-mono text-white">{whatsappNumber}</strong>
            </p>
          </div>

          <div className="bg-emerald-900/70 border border-emerald-800 rounded-2xl px-7 py-5 text-center min-w-[170px] shrink-0">
            <div className="text-4xl font-bold text-amber-300 tabular-nums">{percentage}%</div>
            <div className="text-xs text-emerald-100 mt-1 tabular-nums">
              {correct} / {questions.length} correct
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-emerald-800/80">
          <div>
            <p className="text-xs text-emerald-200">Correct</p>
            <p className="text-xl font-bold text-emerald-300 tabular-nums">{correct}</p>
          </div>
          <div>
            <p className="text-xs text-emerald-200">Wrong</p>
            <p className="text-xl font-bold text-rose-300 tabular-nums">{wrong}</p>
          </div>
          <div>
            <p className="text-xs text-emerald-200">Unanswered</p>
            <p className="text-xl font-bold text-amber-200 tabular-nums">{unanswered}</p>
          </div>
          <div>
            <p className="text-xs text-emerald-200">Time Taken</p>
            <p className="text-xl font-bold text-white tabular-nums">
              {mins}m {secs}s
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onStartNew}
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm transition-colors"
          >
            Start New Practice
          </button>
          <button
            type="button"
            onClick={onRetake}
            className="px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-white font-semibold text-sm transition-colors"
          >
            Retake Same Selection
          </button>
          <button
            type="button"
            onClick={onViewProgress}
            className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 border border-emerald-600 text-white font-semibold text-sm transition-colors"
          >
            View Progress Report
          </button>
        </div>
      </div>

      {/* Detailed Answer Review */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Detailed Answer Review
          </h2>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'wrong', label: 'Wrong / Missed' },
                { id: 'correct', label: 'Correct' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === btn.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <p className="text-center py-8 text-sm text-slate-500">
            No questions match this filter.
          </p>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredItems.map(({ q, idx, chosen }) => {
              const isCorrect = chosen === q.a;
              const statusLabel =
                chosen === undefined ? 'Unanswered' : isCorrect ? 'Correct' : 'Wrong';
              const statusColor =
                chosen === undefined
                  ? 'text-amber-700'
                  : isCorrect
                    ? 'text-emerald-700'
                    : 'text-rose-700';

              return (
                <article key={q.id} className="py-5 first:pt-2 last:pb-1 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 tabular-nums">
                      Q{idx + 1} <span aria-hidden="true">·</span> Chapter {q.c}
                    </span>
                    <span className={`font-semibold ${statusColor}`}>{statusLabel}</span>
                  </div>
                  <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug">
                    {q.q}
                  </p>
                  <div className="text-xs sm:text-sm space-y-1">
                    <p>
                      <span className="text-slate-500">Your answer: </span>
                      <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                        {chosen !== undefined ? `${LETTERS[chosen]}. ${q.o[chosen]}` : 'None'}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500">Correct answer: </span>
                      <strong className="text-emerald-800">
                        {LETTERS[q.a]}. {q.o[q.a]}
                      </strong>
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                    <strong className="text-slate-800">Explanation:</strong> {q.e}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
