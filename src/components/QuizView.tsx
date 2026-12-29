import React from 'react';
import { Clock, Flag, Lightbulb, ArrowLeft, ArrowRight } from 'lucide-react';
import type { ChapterSummary, QuizQuestion } from '../types.ts';

interface QuizViewProps {
  chapters: ChapterSummary[];
  questions: QuizQuestion[];
  currentIndex: number;
  userAnswers: Record<number, number>;
  flaggedIndices: Set<number>;
  timingMode: 'jamb' | 'untimed';
  remainingSeconds: number;
  showInstantExplanation: boolean;
  showSubmitConfirm: boolean;
  savingResult: boolean;
  onSelectOption: (optionIndex: number) => void;
  onToggleFlag: () => void;
  onPrev: () => void;
  onNext: () => void;
  onJump: (index: number) => void;
  onToggleExplanation: () => void;
  onRequestSubmit: () => void;
  onCancelSubmit: () => void;
  onConfirmSubmit: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const QuizView: React.FC<QuizViewProps> = ({
  chapters,
  questions,
  currentIndex,
  userAnswers,
  flaggedIndices,
  timingMode,
  remainingSeconds,
  showInstantExplanation,
  showSubmitConfirm,
  savingResult,
  onSelectOption,
  onToggleFlag,
  onPrev,
  onNext,
  onJump,
  onToggleExplanation,
  onRequestSubmit,
  onCancelSubmit,
  onConfirmSubmit,
}) => {
  const question = questions[currentIndex];
  if (!question) return null;

  const chapterInfo = chapters.find((c) => c.id === question.c);
  const chosenOption = userAnswers[currentIndex];
  const isFlagged = flaggedIndices.has(currentIndex);
  const answeredCount = Object.keys(userAnswers).length;

  const mins = Math.floor(Math.max(0, remainingSeconds) / 60);
  const secs = Math.max(0, remainingSeconds) % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isLowTime = timingMode === 'jamb' && remainingSeconds <= 60;

  return (
    <section className="space-y-5">
      {/* Exam Control Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            {chapterInfo ? chapterInfo.title : `Chapter ${question.c}`}
          </p>
          <p className="text-sm sm:text-base font-bold text-slate-900 tabular-nums">
            Question {currentIndex + 1} of {questions.length}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {timingMode === 'jamb' && (
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-sm font-semibold tabular-nums transition-colors ${
                isLowTime
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-900 text-white'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{formattedTime}</span>
            </div>
          )}
          <button
            type="button"
            onClick={onRequestSubmit}
            disabled={savingResult}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
          >
            {savingResult ? 'Submitting...' : 'Submit Exam'}
          </button>
        </div>
      </div>

      {/* Inline Submit Confirmation */}
      {showSubmitConfirm && (
        <div
          role="alertdialog"
          aria-label="Submit exam confirmation"
          className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <p className="text-sm text-amber-950">
            <strong>Submit your exam now?</strong> You have answered{' '}
            <strong className="tabular-nums">{answeredCount}</strong> of{' '}
            <strong className="tabular-nums">{questions.length}</strong> questions.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onCancelSubmit}
              className="px-3.5 py-2 rounded-lg bg-white border border-amber-300 text-amber-950 text-xs font-semibold hover:bg-amber-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirmSubmit}
              disabled={savingResult}
              className="px-4 py-2 rounded-lg bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 disabled:opacity-60"
            >
              {savingResult ? 'Saving...' : 'Yes, Submit'}
            </button>
          </div>
        </div>
      )}

      {/* Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-start">
        {/* Question Card */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between min-h-[400px] gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                {currentIndex + 1}. {question.q}
              </h2>
              <button
                type="button"
                onClick={onToggleFlag}
                aria-pressed={isFlagged}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  isFlagged
                    ? 'border-amber-400 bg-amber-100 text-amber-950'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
              </button>
            </div>

            <div className="space-y-3" role="radiogroup" aria-label="Answer options">
              {question.o.map((opt, idx) => {
                const isSelected = chosenOption === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectOption(idx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-colors flex items-start gap-3 touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                      isSelected
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                        isSelected
                          ? 'bg-emerald-800 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-snug pt-0.5">{opt}</span>
                  </button>
                );
              })}
            </div>

            {showInstantExplanation && timingMode === 'untimed' && (
              <div
                className={`p-4 rounded-xl border text-sm ${
                  chosenOption === undefined
                    ? 'bg-slate-50 border-slate-200 text-slate-800'
                    : chosenOption === question.a
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                <p className="font-semibold">
                  Correct Answer: {LETTERS[question.a]}. {question.o[question.a]}
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed opacity-90">{question.e}</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-semibold text-sm transition-colors touch-target"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {timingMode === 'untimed' && (
              <button
                type="button"
                onClick={onToggleExplanation}
                className="w-full sm:w-auto order-3 sm:order-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-semibold text-xs sm:text-sm transition-colors touch-target"
              >
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>{showInstantExplanation ? 'Hide Explanation' : 'Show Explanation'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onNext}
              className="flex-1 sm:flex-none order-2 sm:order-3 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm transition-colors touch-target"
            >
              <span>{currentIndex === questions.length - 1 ? 'Review & Submit' : 'Next'}</span>
              {currentIndex < questions.length - 1 && (
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Question Palette */}
        <aside className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
          <h3 className="text-xs font-bold text-slate-600 mb-3">Question Palette</h3>
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-1.5 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
            {questions.map((_, idx) => {
              const isCurrent = idx === currentIndex;
              const flagged = flaggedIndices.has(idx);
              const answered = userAnswers[idx] !== undefined;

              let style = 'bg-slate-100 text-slate-700 hover:bg-slate-200';
              if (answered) style = 'bg-emerald-700 text-white hover:bg-emerald-800';
              if (flagged) style = 'bg-amber-400 text-slate-950 font-bold hover:bg-amber-300';
              if (isCurrent) style += ' ring-2 ring-offset-1 ring-emerald-900';

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onJump(idx)}
                  aria-label={`Question ${idx + 1}${answered ? ', answered' : ''}${flagged ? ', flagged' : ''}`}
                  className={`h-9 rounded-lg text-xs font-semibold tabular-nums transition-colors ${style}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-700 inline-block shrink-0" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-400 inline-block shrink-0" />
              <span>Flagged</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-200 inline-block shrink-0" />
              <span>Unanswered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded ring-2 ring-emerald-900 bg-white inline-block shrink-0" />
              <span>Current</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
