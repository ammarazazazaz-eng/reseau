import React, { useState, lazy, Suspense } from 'react';
import {
  Menu,
  X,
  BookOpen,
  CheckSquare,
  Terminal,
  Calculator,
  Network,
  Sparkles,
  BarChart3,
  Shield,
  SlidersHorizontal,
  Globe,
  LogIn,
  LogOut,
  Home,
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthModal } from './components/AuthModal';
import { ThemeCustomizerModal } from './components/ThemeCustomizerModal';
import { HomeOverview } from './components/HomeOverview';
import { ADMIN_BOOTSTRAP_EMAIL } from './lib/firebase';
import type { AppRoute, Language } from './types';

// Lazy-loaded interactive workspaces for optimal bundle splitting
const AcademiesCatalog = lazy(() =>
  import('./components/AcademiesCatalog').then((m) => ({ default: m.AcademiesCatalog }))
);
const InteractiveLessonView = lazy(() =>
  import('./components/InteractiveLessonView').then((m) => ({ default: m.InteractiveLessonView }))
);
const QuizEngine = lazy(() =>
  import('./components/QuizEngine').then((m) => ({ default: m.QuizEngine }))
);
const CliSimulator = lazy(() =>
  import('./components/CliSimulator').then((m) => ({ default: m.CliSimulator }))
);
const IpCalculatorsSuite = lazy(() =>
  import('./components/IpCalculatorsSuite').then((m) => ({ default: m.IpCalculatorsSuite }))
);
const TopologyWorkspace = lazy(() =>
  import('./components/TopologyWorkspace').then((m) => ({ default: m.TopologyWorkspace }))
);
const AiTutorPanel = lazy(() =>
  import('./components/AiTutorPanel').then((m) => ({ default: m.AiTutorPanel }))
);
const StudentDashboard = lazy(() =>
  import('./components/StudentDashboard').then((m) => ({ default: m.StudentDashboard }))
);
const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);

const WorkspaceLayout: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    route,
    setRoute,
    firebaseUser,
    userProfile,
    signOut,
    setShowAuthModal,
    setShowThemeModal,
  } = useApp();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin =
    Boolean(firebaseUser?.emailVerified) &&
    (userProfile?.role === 'admin' ||
      firebaseUser?.email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL);

  const sidebarItems: Array<{ id: AppRoute; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'academies', label: t.nav.academies, icon: BookOpen },
    { id: 'lesson', label: t.academies.openLesson, icon: BookOpen },
    { id: 'quizzes', label: t.nav.quizzes, icon: CheckSquare },
    { id: 'cli', label: t.nav.cliTerminal, icon: Terminal },
    { id: 'calculators', label: t.nav.calculators, icon: Calculator },
    { id: 'topology', label: t.nav.topology, icon: Network },
    { id: 'tutor', label: t.nav.aiTutor, icon: Sparkles },
    { id: 'dashboard', label: t.nav.dashboard, icon: BarChart3 },
    ...(isAdmin ? [{ id: 'admin' as AppRoute, label: t.nav.admin, icon: Shield }] : []),
  ];

  const handleNav = (r: AppRoute) => {
    setRoute(r);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col nm-canvas">
      {/* Strict 3-Zone Top Header Contract */}
      <header className="sticky top-0 z-30 border-b border-[var(--nm-border)] bg-[var(--nm-surface)]/95 backdrop-blur-sm">
        <div className="nm-workspace-shell px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title (+ mobile menu button) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg hover:bg-[var(--nm-surface-subtle)]"
              aria-label="Toggle Navigation"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
            >
              {t.brand}
            </button>
          </div>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--nm-text-muted)]">
            {(
              [
                { id: 'academies', label: t.nav.academies },
                { id: 'quizzes', label: t.nav.quizzes },
                { id: 'cli', label: t.nav.cliTerminal },
                { id: 'calculators', label: t.nav.calculators },
                { id: 'topology', label: t.nav.topology },
              ] as const
            ).map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  route === link.id
                    ? 'border-[var(--nm-accent)] text-[var(--nm-text)]'
                    : 'border-transparent hover:text-[var(--nm-text)]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            {firebaseUser ? (
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold whitespace-nowrap shrink-0"
              >
                {userProfile?.displayName?.split(' ')[0] || t.nav.dashboard}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold whitespace-nowrap shrink-0"
              >
                {t.actions.signIn}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Workspace Shell: Collapsible Sidebar + Content */}
      <div className="flex-1 nm-workspace-shell w-full flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          />
        )}

        {/* Collapsible Sidebar */}
        <aside
          className={`fixed lg:sticky top-14 z-40 lg:z-10 h-[calc(100vh-3.5rem)] w-64 shrink-0 border-e border-[var(--nm-border)] bg-[var(--nm-surface)] flex flex-col justify-between p-4 transition-transform duration-200 lg:translate-x-0 ${
            sidebarOpen
              ? 'translate-x-0'
              : 'ltr:-translate-x-full rtl:translate-x-full lg:ltr:translate-x-0 lg:rtl:translate-x-0'
          }`}
        >
          <div className="space-y-1 overflow-y-auto">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--nm-accent)] text-white'
                      : 'text-[var(--nm-text-muted)] hover:bg-[var(--nm-surface-subtle)] hover:text-[var(--nm-text)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Language, Theme & Account Controls */}
          <div className="pt-4 border-t border-[var(--nm-border)] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--nm-text-muted)]">
                <Globe className="w-3.5 h-3.5" />
                <span>Language</span>
              </span>
              <div className="flex gap-1 p-0.5 rounded-md bg-[var(--nm-surface-subtle)] border border-[var(--nm-border)]">
                {(['en', 'ar', 'fr'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-1 rounded text-[11px] font-bold uppercase ${
                      language === lang
                        ? 'bg-[var(--nm-accent)] text-white'
                        : 'text-[var(--nm-text-muted)]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowThemeModal(true)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{t.actions.customizeTheme}</span>
            </button>

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => void signOut()}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium text-red-400 hover:bg-red-500/10"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.actions.signOut}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg nm-btn-primary text-xs font-medium"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.actions.signIn}</span>
              </button>
            )}
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-20 md:pb-8">
          <Suspense
            fallback={
              <div className="nm-card py-12 text-center text-sm text-[var(--nm-text-muted)]">
                Loading NETMASTER workspace...
              </div>
            }
          >
            {route === 'home' && <HomeOverview />}
            {route === 'academies' && <AcademiesCatalog />}
            {route === 'lesson' && <InteractiveLessonView />}
            {route === 'quizzes' && <QuizEngine />}
            {route === 'cli' && <CliSimulator />}
            {route === 'calculators' && <IpCalculatorsSuite />}
            {route === 'topology' && <TopologyWorkspace />}
            {route === 'tutor' && <AiTutorPanel />}
            {route === 'dashboard' && <StudentDashboard />}
            {route === 'admin' && <AdminPanel />}
          </Suspense>
        </main>
      </div>

      {/* Compact Mobile Bottom Navigation (Strictly <= 56px / < 10% viewport) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-13 border-t border-[var(--nm-border)] bg-[var(--nm-surface)] grid grid-cols-5"
      >
        {(
          [
            { id: 'academies', icon: BookOpen, label: t.nav.academies },
            { id: 'cli', icon: Terminal, label: 'CLI' },
            { id: 'calculators', icon: Calculator, label: 'IP' },
            { id: 'quizzes', icon: CheckSquare, label: 'Quiz' },
            { id: 'tutor', icon: Sparkles, label: 'AI' },
          ] as const
        ).map((m) => {
          const Icon = m.icon;
          const active = route === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleNav(m.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
                active ? 'text-[var(--nm-accent)]' : 'text-[var(--nm-text-muted)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-[60px]">{m.label}</span>
            </button>
          );
        })}
      </nav>

      <AuthModal />
      <ThemeCustomizerModal />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <WorkspaceLayout />
      </AppProvider>
    </ErrorBoundary>
  );
}
