import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ChapterSummary } from '../types.ts';

interface SummariesViewProps {
  chapters: ChapterSummary[];
  onBack: () => void;
  onPracticeChapter: (chapterId: number) => void;
}

export const SummariesView: React.FC<SummariesViewProps> = ({
  chapters,
  onBack,
  onPracticeChapter,
}) => {
  return (
    <section className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Chapter-by-Chapter Summaries
          </h1>
          <p className="text-sm text-slate-600">
            Complete revision notes for all {chapters.length} chapters of <em>Wounds to Wings</em>.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Quiz Setup</span>
        </button>
      </div>

      <div className="space-y-4">
        {chapters.map((ch) => (
          <article
            key={ch.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Chapter {ch.id} <span aria-hidden="true">·</span> {ch.pages}
                </p>
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">{ch.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => onPracticeChapter(ch.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Practice Chapter {ch.id}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-[75ch]">
              {ch.summary}
            </p>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <h3 className="text-xs font-semibold text-amber-800">
                Key JAMB Facts to Remember
              </h3>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700">
                {ch.keyPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
