import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { auth, authFetch, logOut, signInWithGoogle } from './lib/firebase.ts';
import type {
  ChapterSummary,
  ProgressResponse,
  QuizQuestion,
  UserProfile,
} from './types.ts';
import { TopBar, type AppView } from './components/TopBar.tsx';
import { AuthGate } from './components/AuthGate.tsx';
import { ActivationGate } from './components/ActivationGate.tsx';
import { SummariesView } from './components/SummariesView.tsx';
import { QuizView } from './components/QuizView.tsx';
import { ResultsView } from './components/ResultsView.tsx';
import { ProgressView } from './components/ProgressView.tsx';
import { AdminPanel } from './components/AdminPanel.tsx';

interface PublicConfig {
  tutorialName: string;
  novelTitle: string;
  author: string;
  examLabel: string;
  whatsappNumber: string;
  whatsappInternational: string;
  chapterCount: number;
  questionCount: number;
}

const DEFAULT_PUBLIC_CONFIG: PublicConfig = {
  tutorialName: 'The Science Square Tutorials',
  novelTitle: 'Wounds to Wings',
  author: 'Samuel Adekoya',
  examLabel: '2027 JAMB UTME',
  whatsappNumber: '08137450840',
  whatsappInternational: '2348137450840',
  chapterCount: 11,
  questionCount: 154,
};

export default function App() {
  const [publicConfig, setPublicConfig] = useState<PublicConfig>(DEFAULT_PUBLIC_CONFIG);
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Protected CBT data (fetched only after authentication + activation)
  const [chapters, setChapters] = useState<ChapterSummary[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [progress, setProgress] = useState<ProgressResponse>({
    attempts: [],
    chapterStats: {},
  });
  const [loadingContent, setLoadingContent] = useState(false);

  // Navigation & UI state
  const [activeView, setActiveView] = useState<AppView>('home');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Student display name editor
  const [nameInput, setNameInput] = useState('');
  const [savingName, setSavingName] = useState(false);

  // Quiz setup state
  const [selectedChapters, setSelectedChapters] = useState<Set<number>>(
    () => new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
  );
  const [timingMode, setTimingMode] = useState<'jamb' | 'untimed'>('jamb');
  const [shuffleQuestions, setShuffleQuestions] = useState(true);

  // Active exam state
  const [quizActive, setQuizActive] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flaggedIndices, setFlaggedIndices] = useState<Set<number>>(() => new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showInstantExp, setShowInstantExp] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [savingResult, setSavingResult] = useState(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const copyText = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`${label} copied to clipboard.`);
      } catch {
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        showToast(`${label} copied to clipboard.`);
      }
    },
    [showToast],
  );

  // Load minimal public metadata on boot
  useEffect(() => {
    fetch('/api/public-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPublicConfig(data as PublicConfig);
      })
      .catch(() => {
        // Keep safe default metadata
      });
  }, []);

  const loadProtectedData = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [contentRes, progressRes] = await Promise.all([
        authFetch('/api/content'),
        authFetch('/api/progress'),
      ]);

      if (!contentRes.ok) {
        const err = await contentRes.json().catch(() => ({}));
        throw new Error(err.error || 'Could not load CBT content.');
      }
      if (!progressRes.ok) {
        const err = await progressRes.json().catch(() => ({}));
        throw new Error(err.error || 'Could not load progress report.');
      }

      const contentData = await contentRes.json();
      const progressData = await progressRes.json();
      setChapters(contentData.chapters as ChapterSummary[]);
      setQuestions(contentData.questions as QuizQuestion[]);
      setProgress(progressData as ProgressResponse);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load CBT library.');
    } finally {
      setLoadingContent(false);
    }
  }, [showToast]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthError(null);

      if (!user) {
        setProfile(null);
        setChapters([]);
        setQuestions([]);
        setProgress({ attempts: [], chapterStats: {} });
        setQuizActive(false);
        setActiveView('home');
        setAuthReady(true);
        return;
      }

      setLoadingProfile(true);
      try {
        const res = await authFetch('/api/me');
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to load your account.');
        }
        const loaded = data.user as UserProfile;
        setProfile(loaded);
        setNameInput(loaded.displayName || '');

        if (loaded.isActivated) {
          await loadProtectedData();
        }
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Could not verify your account.');
      } finally {
        setLoadingProfile(false);
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, [loadProtectedData]);

  // Finish quiz handler wrapped cleanly for timer expiry
  const finishQuizRef = useRef<() => void>(() => {});

  // Exam timer interval
  useEffect(() => {
    if (!quizActive || activeView !== 'quiz') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timingMode === 'jamb') {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            window.clearInterval(id);
            showToast('Time is up. Submitting your exam automatically.');
            finishQuizRef.current();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [quizActive, activeView, timingMode, showToast]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user') return;
      if (code === 'auth/popup-blocked') {
        setAuthError('Sign-in popup was blocked by your browser. Please allow popups and try again.');
        return;
      }
      setAuthError('Could not complete Google Sign-In. Please try again.');
    }
  };

  const handleSignOut = async () => {
    setQuizActive(false);
    await logOut();
    showToast('Signed out safely.');
  };

  const handleActivate = async (
    code: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await authFetch('/api/activate', {
        method: 'POST',
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || 'Invalid activation code.' };
      }
      const updatedUser = data.user as UserProfile;
      setProfile(updatedUser);
      setNameInput(updatedUser.displayName || '');
      showToast('Account unlocked. Welcome to Wounds to Wings CBT!');
      await loadProtectedData();
      setActiveView('home');
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to verify activation code.',
      };
    }
  };

  const handleSaveName = async () => {
    const trimmed = nameInput.trim();
    if (!trimmed) {
      showToast('Please enter your name first.');
      return;
    }
    setSavingName(true);
    try {
      const res = await authFetch('/api/me', {
        method: 'PATCH',
        body: JSON.stringify({ displayName: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not save your name.');
      }
      setProfile(data.user as UserProfile);
      showToast(`Welcome, ${trimmed}! Your name is saved.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not save your name.');
    } finally {
      setSavingName(false);
    }
  };

  const toggleChapter = (chapterId: number) => {
    setSelectedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const selectAllChapters = (all: boolean) => {
    if (all) setSelectedChapters(new Set(chapters.map((c) => c.id)));
    else setSelectedChapters(new Set());
  };

  const startQuiz = useCallback(
    (options?: { retake?: boolean; chapterOverride?: number[] }) => {
      const chapterList = options?.chapterOverride ?? Array.from(selectedChapters);
      if (!options?.retake && chapterList.length === 0) {
        showToast('Please select at least one chapter to practice.');
        return;
      }

      let pool = activeQuestions;
      if (!options?.retake) {
        const chapterSet = new Set(chapterList);
        pool = questions.filter((q) => chapterSet.has(q.c));
        if (shuffleQuestions) {
          pool = [...pool].sort(() => Math.random() - 0.5);
        }
      }

      if (pool.length === 0) {
        showToast('No questions available for the selected chapters.');
        return;
      }

      setActiveQuestions(pool);
      setUserAnswers({});
      setFlaggedIndices(new Set());
      setCurrentIndex(0);
      setElapsedSeconds(0);
      setRemainingSeconds(timingMode === 'jamb' ? pool.length * 40 : 0);
      setShowInstantExp(false);
      setShowSubmitConfirm(false);
      setQuizActive(true);
      setActiveView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [selectedChapters, questions, activeQuestions, shuffleQuestions, timingMode, showToast],
  );

  const practiceSingleChapter = (chapterId: number) => {
    setSelectedChapters(new Set([chapterId]));
    startQuiz({ chapterOverride: [chapterId] });
  };

  const finishQuiz = useCallback(async () => {
    if (savingResult || activeQuestions.length === 0) return;
    setSavingResult(true);
    setShowSubmitConfirm(false);

    const payloadItems = activeQuestions.map((q, idx) => ({
      questionId: q.id,
      selectedOption: userAnswers[idx] ?? null,
    }));

    try {
      const res = await authFetch('/api/attempts', {
        method: 'POST',
        body: JSON.stringify({
          mode: timingMode === 'jamb' ? 'JAMB Timed' : 'Untimed',
          timeTakenSeconds: elapsedSeconds,
          items: payloadItems,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not save quiz result.');
      }
      setProgress(data.progress as ProgressResponse);
      showToast('Quiz submitted and saved to your progress report.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Score shown below (save delayed).');
    } finally {
      setSavingResult(false);
      setQuizActive(false);
      setActiveView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [savingResult, activeQuestions, userAnswers, timingMode, elapsedSeconds, showToast]);

  useEffect(() => {
    finishQuizRef.current = () => {
      void finishQuiz();
    };
  }, [finishQuiz]);

  const handleClearHistory = async () => {
    try {
      const res = await authFetch('/api/progress', { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to clear progress history.');
      }
      setProgress({ attempts: [], chapterStats: {} });
      showToast('Quiz history and chapter mastery cleared.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not clear history.');
    }
  };

  const selectedQuestionCount = useMemo(
    () => questions.filter((q) => selectedChapters.has(q.c)).length,
    [questions, selectedChapters],
  );

  const allocatedSeconds = selectedQuestionCount * 40;
  const allocatedMins = Math.floor(allocatedSeconds / 60);
  const allocatedSecs = allocatedSeconds % 60;

  // Loading state
  if (!authReady || loadingProfile) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-amber-400 font-display font-extrabold text-sm flex items-center justify-center mx-auto">
            SS
          </div>
          <p className="text-sm font-medium text-slate-600">Loading Science Square CBT...</p>
        </div>
      </div>
    );
  }

  // Unauthenticated view: Sign Up / Sign In Gate
  if (!firebaseUser || !profile) {
    return (
      <>
        <AuthGate
          onGoogleSignIn={handleGoogleSignIn}
          whatsappNumber={publicConfig.whatsappNumber}
          chapterCount={publicConfig.chapterCount}
          questionCount={publicConfig.questionCount}
          errorMessage={authError}
          onCopyPhone={() => copyText(publicConfig.whatsappNumber, 'WhatsApp number')}
        />
        {toast && (
          <div
            role="status"
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 z-50 sm:max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium"
          >
            {toast}
          </div>
        )}
      </>
    );
  }

  const isAdmin = profile.role === 'admin';
  const isActivated = profile.isActivated || isAdmin;
  const userLabel = profile.displayName || profile.email;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSignOut={handleSignOut}
        quizActive={quizActive}
        isAdmin={isAdmin}
        isActivated={isActivated}
        userLabel={userLabel}
      />

      {!isActivated ? (
        <ActivationGate
          user={profile}
          whatsappNumber={publicConfig.whatsappNumber}
          whatsappInternational={publicConfig.whatsappInternational}
          onActivate={handleActivate}
          onCopyPhone={() => copyText(publicConfig.whatsappNumber, 'WhatsApp number')}
          onSignOut={handleSignOut}
        />
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {loadingContent && chapters.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-sm text-slate-600">
              Loading chapters and question bank...
            </div>
          ) : activeView === 'admin' && isAdmin ? (
            <AdminPanel onNotify={showToast} onCopyText={copyText} />
          ) : activeView === 'summaries' ? (
            <SummariesView
              chapters={chapters}
              onBack={() => setActiveView('home')}
              onPracticeChapter={practiceSingleChapter}
            />
          ) : activeView === 'quiz' && quizActive ? (
            <QuizView
              chapters={chapters}
              questions={activeQuestions}
              currentIndex={currentIndex}
              userAnswers={userAnswers}
              flaggedIndices={flaggedIndices}
              timingMode={timingMode}
              remainingSeconds={remainingSeconds}
              showInstantExplanation={showInstantExp}
              showSubmitConfirm={showSubmitConfirm}
              savingResult={savingResult}
              onSelectOption={(idx) =>
                setUserAnswers((prev) => ({ ...prev, [currentIndex]: idx }))
              }
              onToggleFlag={() =>
                setFlaggedIndices((prev) => {
                  const next = new Set(prev);
                  if (next.has(currentIndex)) next.delete(currentIndex);
                  else next.add(currentIndex);
                  return next;
                })
              }
              onPrev={() => {
                if (currentIndex > 0) {
                  setCurrentIndex((i) => i - 1);
                  setShowInstantExp(false);
                }
              }}
              onNext={() => {
                if (currentIndex < activeQuestions.length - 1) {
                  setCurrentIndex((i) => i + 1);
                  setShowInstantExp(false);
                } else {
                  setShowSubmitConfirm(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              onJump={(idx) => {
                setCurrentIndex(idx);
                setShowInstantExp(false);
              }}
              onToggleExplanation={() => setShowInstantExp((v) => !v)}
              onRequestSubmit={() => {
                setShowSubmitConfirm(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onCancelSubmit={() => setShowSubmitConfirm(false)}
              onConfirmSubmit={() => void finishQuiz()}
            />
          ) : activeView === 'results' ? (
            <ResultsView
              questions={activeQuestions}
              userAnswers={userAnswers}
              elapsedSeconds={elapsedSeconds}
              whatsappNumber={publicConfig.whatsappNumber}
              onStartNew={() => setActiveView('home')}
              onRetake={() => startQuiz({ retake: true })}
              onViewProgress={() => setActiveView('progress')}
            />
          ) : activeView === 'progress' ? (
            <ProgressView
              user={profile}
              chapters={chapters}
              progress={progress}
              onNewPractice={() => setActiveView('home')}
              onClearHistory={handleClearHistory}
            />
          ) : (
            /* Dashboard & Quiz Setup */
            <section className="space-y-6">
              {/* Hero Banner */}
              <div className="bg-emerald-950 text-white rounded-2xl p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6">
                <div className="max-w-3xl space-y-3">
                  <p className="text-xs font-medium text-amber-300">
                    {publicConfig.examLabel} <span aria-hidden="true">·</span> Use of English Novel
                  </p>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance">
                    Wounds to Wings: Journey of Reclamation and Rise
                  </h1>
                  <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                    By <strong className="text-white">{publicConfig.author}</strong>. Master every chapter with concise summaries and test your readiness with{' '}
                    <strong className="text-white tabular-nums">{questions.length}</strong> JAMB-standard objective questions curated by{' '}
                    <strong className="text-white">{publicConfig.tutorialName}</strong>.
                  </p>
                </div>

                {/* Student Name Input Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 max-w-md">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Enter your name to save progress..."
                    maxLength={80}
                    className="flex-1 bg-white text-slate-900 placeholder:text-slate-400 px-3.5 py-2.5 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="button"
                    onClick={handleSaveName}
                    disabled={savingName}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-emerald-950 font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    {savingName ? 'Saving...' : 'Save Name'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-emerald-200 tabular-nums pt-2 border-t border-emerald-800/80">
                  <span>{chapters.length} Chapters</span>
                  <span aria-hidden="true" className="text-emerald-600">·</span>
                  <span>{questions.length} Questions</span>
                  <span aria-hidden="true" className="text-emerald-600">·</span>
                  <span>Timed &amp; Untimed Modes</span>
                  <span aria-hidden="true" className="text-emerald-600">·</span>
                  <span>{progress.attempts.length} Saved Attempts</span>
                </div>
              </div>

              {/* Practice Configuration Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {/* Chapter Selector */}
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        1. Select Chapters to Practice
                      </h2>
                      <p className="text-xs text-slate-500">
                        Choose one, multiple, or all {chapters.length} chapters.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => selectAllChapters(true)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors whitespace-nowrap"
                      >
                        Select All
                      </button>
                      <button
                        type="button"
                        onClick={() => selectAllChapters(false)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors whitespace-nowrap"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
                    {chapters.map((ch) => {
                      const count = questions.filter((q) => q.c === ch.id).length;
                      const checked = selectedChapters.has(ch.id);
                      return (
                        <label
                          key={ch.id}
                          className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                            checked
                              ? 'border-emerald-700 bg-emerald-50/60'
                              : 'border-slate-200 hover:border-emerald-400'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChapter(ch.id)}
                              className="accent-emerald-800 w-4 h-4 rounded shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                                {ch.title}
                              </div>
                              <div className="text-xs text-slate-500 tabular-nums">
                                {ch.pages} <span aria-hidden="true">·</span> {count} Qs
                              </div>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Timing Mode & Launch */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          2. Choose Timing Mode
                        </h2>
                        <p className="text-xs text-slate-500">
                          Practice under exam pressure or learn at your own pace.
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <label
                          className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                            timingMode === 'jamb'
                              ? 'border-emerald-700 bg-emerald-50/60'
                              : 'border-slate-200 hover:border-emerald-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="timingMode"
                            value="jamb"
                            checked={timingMode === 'jamb'}
                            onChange={() => setTimingMode('jamb')}
                            className="mt-1 accent-emerald-800"
                          />
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              JAMB Standard Timing
                            </div>
                            <div className="text-xs text-slate-600 leading-relaxed">
                              40 seconds per question. Auto-submits when time expires.
                            </div>
                          </div>
                        </label>

                        <label
                          className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                            timingMode === 'untimed'
                              ? 'border-emerald-700 bg-emerald-50/60'
                              : 'border-slate-200 hover:border-emerald-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="timingMode"
                            value="untimed"
                            checked={timingMode === 'untimed'}
                            onChange={() => setTimingMode('untimed')}
                            className="mt-1 accent-emerald-800"
                          />
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              Practice Without Time
                            </div>
                            <div className="text-xs text-slate-600 leading-relaxed">
                              No countdown clock. Check explanations as you practice.
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm tabular-nums">
                      <div className="flex justify-between text-slate-600">
                        <span>Selected Chapters</span>
                        <span className="font-semibold text-slate-900">
                          {selectedChapters.size}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Total Questions</span>
                        <span className="font-semibold text-emerald-800">
                          {selectedQuestionCount}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Allocated Time</span>
                        <span className="font-semibold text-slate-900">
                          {timingMode === 'jamb'
                            ? selectedQuestionCount === 0
                              ? '0 min'
                              : `${allocatedMins} min ${allocatedSecs > 0 ? `${allocatedSecs} sec` : ''}`
                            : 'No Time Limit'}
                        </span>
                      </div>
                    </div>

                    <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={shuffleQuestions}
                        onChange={(e) => setShuffleQuestions(e.target.checked)}
                        className="accent-emerald-800 rounded"
                      />
                      <span>Shuffle question order</span>
                    </label>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => startQuiz()}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl transition-colors text-sm touch-target"
                    >
                      <span>Start CBT Practice</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('summaries')}
                      className="w-full py-2.5 px-4 bg-amber-50 hover:bg-amber-100 text-amber-900 font-semibold rounded-xl border border-amber-200 transition-colors text-xs"
                    >
                      Read Chapter Summaries First
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 mt-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-center sm:text-left space-y-0.5">
            <p className="text-white font-semibold text-sm">{publicConfig.tutorialName}</p>
            <p>
              Preparing JAMB UTME candidates for excellence. Based on{' '}
              <em>{publicConfig.novelTitle}</em> by {publicConfig.author}.
            </p>
          </div>
          <a
            href={`https://wa.me/${publicConfig.whatsappInternational}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-amber-300 hover:text-amber-200 font-medium font-mono tabular-nums transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp {publicConfig.whatsappNumber}</span>
          </a>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 z-50 sm:max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
