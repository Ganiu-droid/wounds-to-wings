import React, { useState } from 'react';
import { Lock, MessageCircle, Copy, Check, KeyRound, ArrowRight, LogOut } from 'lucide-react';
import type { UserProfile } from '../types.ts';

interface ActivationGateProps {
  user: UserProfile;
  whatsappNumber: string;
  whatsappInternational: string;
  onActivate: (code: string) => Promise<{ ok: boolean; error?: string }>;
  onCopyPhone: () => void;
  onSignOut: () => void;
}

export const ActivationGate: React.FC<ActivationGateProps> = ({
  user,
  whatsappNumber,
  whatsappInternational,
  onActivate,
  onCopyPhone,
  onSignOut,
}) => {
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const studentLabel = user.displayName || user.email.split('@')[0] || 'Student';
  const whatsappMessage = `Hello Science Square Tutorials! I just signed up for the Wounds to Wings CBT App.\nName: ${studentLabel}\nEmail: ${user.email}\nPlease send my unique activation code.`;
  const whatsappHref = `https://wa.me/${whatsappInternational}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const formatCodeInput = (value: string) => {
    const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.startsWith('SST')) {
      const rest = cleaned.slice(3, 11);
      if (rest.length <= 4) return rest.length ? `SST-${rest}` : 'SST-';
      return `SST-${rest.slice(0, 4)}-${rest.slice(4, 8)}`;
    }
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 7) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7, 11)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = code.trim();
    if (!trimmed) {
      setError('Please enter the activation code sent to you on WhatsApp.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await onActivate(trimmed);
      if (!result.ok) {
        setError(result.error || 'Could not activate your account with this code.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = () => {
    onCopyPhone();
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {/* Left: Request Code Instructions */}
        <div className="lg:col-span-5 bg-emerald-950 text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-balance">
              Activation Code Required
            </h1>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Your account is signed in, but access to <strong className="text-white">Wounds to Wings</strong> chapter summaries and all 154 JAMB CBT questions is locked until you redeem your unique one-time code.
            </p>
          </div>

          <div className="space-y-3 pt-5 border-t border-emerald-800/80">
            <p className="text-xs font-medium text-emerald-200">Request your code via WhatsApp:</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-sm transition-colors touch-target"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-emerald-100 font-medium text-xs transition-colors"
            >
              {copiedPhone ? (
                <>
                  <Check className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                  <span>Phone number copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono tabular-nums">Copy {whatsappNumber}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Enter Code Form */}
        <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center gap-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500">
                Signed in as <strong className="text-slate-800">{user.email}</strong>
              </p>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-800 underline-offset-2 hover:underline transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Enter your unique activation code
            </h2>
            <p className="text-sm text-slate-600">
              Each code is tied to a single student account and cannot be shared or reused.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="activation-code-input"
                className="block text-sm font-semibold text-slate-800"
              >
                Activation Code
              </label>
              <div className="relative">
                <KeyRound
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="activation-code-input"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={code}
                  onChange={(e) => {
                    setCode(formatCodeInput(e.target.value));
                    if (error) setError(null);
                  }}
                  placeholder="SST-XXXX-XXXX"
                  maxLength={13}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-slate-900 font-mono text-base tracking-wider uppercase focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 transition-colors"
                />
              </div>
              <p className="text-xs text-slate-500">
                Format example: <span className="font-mono text-slate-700">SST-7K9P-M4X2</span>
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-bold text-sm transition-colors touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
            >
              <span>{submitting ? 'Verifying code...' : 'Unlock CBT App'}</span>
              {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
            No code, no access. If your code was lost or shows as already used, message The Science Square Tutorials on WhatsApp at{' '}
            <span className="font-mono font-semibold text-slate-700">{whatsappNumber}</span>{' '}
            with your registered email address.
          </div>
        </div>
      </div>
    </main>
  );
};
