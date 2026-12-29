import React, { useState } from 'react';
import { BookOpen, KeyRound, ShieldCheck, MessageCircle, Copy, Check } from 'lucide-react';

interface AuthGateProps {
  onGoogleSignIn: () => Promise<void>;
  whatsappNumber: string;
  chapterCount: number;
  questionCount: number;
  errorMessage: string | null;
  onCopyPhone: () => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  onGoogleSignIn,
  whatsappNumber,
  chapterCount,
  questionCount,
  errorMessage,
  onCopyPhone,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [copied, setCopied] = useState(false);

  const handleAuth = async () => {
    setSubmitting(true);
    try {
      await onGoogleSignIn();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = () => {
    onCopyPhone();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Minimal Top Bar */}
      <header className="bg-emerald-950 text-white border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3 sm:gap-8">
          <span className="font-display text-sm sm:text-base font-bold tracking-tight whitespace-nowrap shrink-0">
            Science Square CBT
          </span>
          <a
            href={`https://wa.me/2348137450840?text=${encodeURIComponent(
              'Hello Science Square Tutorials, I would like an activation code for the Wounds to Wings CBT app.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="hidden sm:inline">WhatsApp </span>
              {whatsappNumber}
            </span>
          </a>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-16">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
          {/* Left Editorial Introduction */}
          <div className="lg:col-span-7 bg-emerald-950 text-white rounded-2xl p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 sm:gap-8">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 font-display font-extrabold text-lg flex items-center justify-center">
                SS
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-amber-300">
                  2027 JAMB UTME · Use of English Novel
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-balance">
                  Wounds to Wings: Journey of Reclamation and Rise
                </h1>
                <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                  Official student CBT portal by <strong className="text-white">The Science Square Tutorials</strong>. Study all {chapterCount} chapter summaries of Samuel Adekoya&apos;s novel and practice {questionCount} JAMB-standard objective questions with timed exam simulation and cloud-saved progress reports.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-emerald-200 tabular-nums pt-2 border-t border-emerald-800/80">
                <span>{chapterCount} Chapter Summaries</span>
                <span aria-hidden="true" className="text-emerald-600">·</span>
                <span>{questionCount} Objective Questions</span>
                <span aria-hidden="true" className="text-emerald-600">·</span>
                <span>Timed &amp; Untimed Modes</span>
              </div>
            </div>

            {/* 3-Step Access Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-emerald-800/80">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-amber-300">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">01. Create Account</span>
                </div>
                <p className="text-xs text-emerald-100/80 leading-relaxed">
                  Sign up or sign in securely with your Google account.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-amber-300">
                  <KeyRound className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">02. Get Unique Code</span>
                </div>
                <p className="text-xs text-emerald-100/80 leading-relaxed">
                  Receive your one-time activation code via WhatsApp.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-amber-300">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold">03. Unlock CBT</span>
                </div>
                <p className="text-xs text-emerald-100/80 leading-relaxed">
                  Access summaries, exams, and saved mastery tracking anywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Right Auth Card */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Interactive Sign Up / Sign In Segmented Switch */}
              <div
                className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg"
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => setMode('signup')}
                  className={`py-2 px-3 text-sm font-semibold rounded-md transition-colors ${
                    mode === 'signup'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signin'}
                  onClick={() => setMode('signin')}
                  className={`py-2 px-3 text-sm font-semibold rounded-md transition-colors ${
                    mode === 'signin'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sign In
                </button>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {mode === 'signup' ? 'Create your student account' : 'Welcome back'}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {mode === 'signup'
                    ? 'Register in one click using Google. After signing in, enter your unique WhatsApp activation code to unlock the full CBT library.'
                    : 'Sign in with Google to continue your practice sessions and view your saved progress report.'}
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="button"
                onClick={handleAuth}
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-3 transition-colors touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#ffffff"
                    d="M21.35 11.1H12v2.9h5.35c-.25 1.35-1.05 2.5-2.25 3.25v2.7h3.6c2.1-1.95 3.3-4.8 3.3-8.15 0-.25-.05-.5-.1-.7z"
                  />
                  <path
                    fill="#fde68a"
                    d="M12 22c2.95 0 5.45-1 7.25-2.7l-3.6-2.7c-1 .65-2.25 1.05-3.65 1.05-2.8 0-5.15-1.9-6-4.45H2.3v2.8C4.1 19.6 7.75 22 12 22z"
                  />
                  <path
                    fill="#a7f3d0"
                    d="M6 13.2c-.2-.65-.35-1.3-.35-2s.15-1.35.35-2V6.4H2.3C1.45 8.1 1 10 1 12s.45 3.9 1.3 5.6L6 13.2z"
                  />
                  <path
                    fill="#fef3c7"
                    d="M12 5.35c1.6 0 3.05.55 4.2 1.65l3.1-3.1C17.45 2.15 14.95 1 12 1 7.75 1 4.1 3.4 2.3 6.4L6 9.2c.85-2.55 3.2-4.45 6-4.45z"
                  />
                </svg>
                <span>
                  {submitting
                    ? 'Connecting...'
                    : mode === 'signup'
                      ? 'Continue with Google to Sign Up'
                      : 'Sign In with Google'}
                </span>
              </button>

              <p className="text-xs text-slate-500 leading-relaxed">
                Access is protected. Every student account requires a unique single-use activation code issued by The Science Square Tutorials before questions or summaries become visible.
              </p>
            </div>

            {/* Contact Block */}
            <div className="pt-5 border-t border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Need an activation code?</p>
                <p className="text-sm font-semibold text-slate-900 font-mono tabular-nums">
                  {whatsappNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
