import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  BarChart3,
  Clock,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';

export type AppView = 'home' | 'summaries' | 'progress' | 'quiz' | 'results' | 'admin';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onSignOut: () => void;
  quizActive: boolean;
  isAdmin: boolean;
  isActivated: boolean;
  userLabel: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  onSignOut,
  quizActive,
  isAdmin,
  isActivated,
  userLabel,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: Array<{
    id: AppView;
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    show: boolean;
  }> = [
    {
      id: 'home',
      label: 'Dashboard',
      description: 'Quiz setup & chapter selection',
      icon: LayoutDashboard,
      show: isActivated,
    },
    {
      id: 'summaries',
      label: 'Summaries',
      description: 'All 11 chapter revision notes',
      icon: BookOpen,
      show: isActivated,
    },
    {
      id: 'progress',
      label: 'Progress',
      description: 'Mastery & saved attempt history',
      icon: BarChart3,
      show: isActivated,
    },
    {
      id: 'quiz',
      label: 'Active Exam',
      description: 'Resume your current CBT session',
      icon: Clock,
      show: isActivated && quizActive,
    },
    {
      id: 'admin',
      label: 'Admin',
      description: 'Activation codes & student access',
      icon: ShieldCheck,
      show: isAdmin,
    },
  ];

  const visibleNav = navItems.filter((item) => item.show);

  // Close drawer on Escape and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleSelectView = (view: AppView) => {
    setMenuOpen(false);
    onNavigate(view);
  };

  const handleSignOutClick = () => {
    setMenuOpen(false);
    onSignOut();
  };

  const currentIs = (id: AppView) =>
    activeView === id || (activeView === 'results' && id === 'home');

  return (
    <>
      <header className="sticky top-0 z-40 bg-emerald-950 text-white border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSelectView(isActivated ? 'home' : isAdmin ? 'admin' : 'home')}
            className="font-display text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
          >
            Science Square CBT
          </button>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 min-w-0"
          >
            {visibleNav.map((item) => {
              const active = currentIs(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectView(item.id)}
                  className={`h-14 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'border-amber-400 text-white font-semibold'
                      : 'border-transparent text-emerald-200 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Visible Sign Out Action & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden lg:inline text-xs text-emerald-200/90 max-w-[160px] truncate">
              {userLabel}
            </span>
            <button
              type="button"
              onClick={handleSignOutClick}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Sign Out</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-1.5 rounded-lg text-white hover:bg-emerald-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Side Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation menu"
          className="absolute inset-0 w-full h-full bg-slate-950/55 cursor-default"
        />

        {/* Drawer Panel */}
        <aside
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`absolute top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white text-slate-900 shadow-2xl flex flex-col transform transition-transform duration-200 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="bg-emerald-950 text-white px-5 py-4 flex items-center justify-between gap-3 border-b border-emerald-900">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold tracking-tight truncate">
                Science Square CBT
              </p>
              <p className="text-xs text-emerald-200 truncate">{userLabel}</p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-emerald-100 hover:bg-emerald-900 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
          >
            {visibleNav.map((item) => {
              const Icon = item.icon;
              const active = currentIs(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectView(item.id)}
                  className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-left transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    active
                      ? 'bg-emerald-50 text-emerald-950 border border-emerald-200'
                      : 'text-slate-700 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      active ? 'text-emerald-800' : 'text-slate-500'
                    }`}
                    aria-hidden={true}
                  />
                  <div className="min-w-0">
                    <div className={`text-sm ${active ? 'font-bold' : 'font-semibold'}`}>
                      {item.label}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{item.description}</div>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Drawer Footer Action */}
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <button
              type="button"
              onClick={handleSignOutClick}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
