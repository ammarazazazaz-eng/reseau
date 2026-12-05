import React from 'react';
import { Award, BookOpen, Clock, Target, TrendingUp, LogIn, ArrowRight } from 'lucide-react';
import { ACADEMIES } from '../data/academies';
import { LESSONS } from '../data/lessons';
import { pickLang } from '../lib/i18n';
import { useApp } from '../context/AppContext';

export const StudentDashboard: React.FC = () => {
  const {
    t,
    language,
    firebaseUser,
    userProfile,
    setShowAuthModal,
    progressMap,
    attempts,
    achievements,
    openLesson,
    setRoute,
  } = useApp();

  const completedCount = Object.values(progressMap).filter((p) => p.status === 'completed').length;
  const overallMastery = LESSONS.length > 0 ? Math.round((completedCount / LESSONS.length) * 100) : 0;

  const avgQuizPct =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length)
      : 0;

  const totalMinutes = userProfile?.studyMinutes ?? completedCount * 15;
  const totalPoints =
    userProfile?.totalPoints ??
    attempts.reduce((s, a) => s + a.score, 0) + completedCount * 50;

  // Aggregate quiz scores per academy from real attempts
  const academyScores = ACADEMIES.map((ac) => {
    const acAttempts = attempts.filter((a) => a.academyId === ac.id);
    const acAvg =
      acAttempts.length > 0
        ? Math.round(acAttempts.reduce((s, a) => s + a.percentage, 0) / acAttempts.length)
        : null;
    return { academy: ac, avg: acAvg, count: acAttempts.length };
  });

  const weakTopics = Array.from(
    new Set(attempts.flatMap((a) => a.weakTopics || []))
  ).slice(0, 8);

  const recommendedLessons = LESSONS.filter(
    (l) => progressMap[l.id]?.status !== 'completed'
  ).slice(0, 3);

  const hasAnyActivity = completedCount > 0 || attempts.length > 0;

  return (
    <div className="space-y-6">
      <div className="nm-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="nm-section-title font-bold">{t.dashboard.title}</h2>
          <p className="text-sm text-[var(--nm-text-muted)]">{t.dashboard.subtitle}</p>
        </div>

        {!firebaseUser && (
          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold shrink-0 self-start"
          >
            <LogIn className="w-4 h-4" />
            <span>{t.actions.signIn}</span>
          </button>
        )}
      </div>

      {!firebaseUser && (
        <div className="p-3.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-400 text-xs">
          {t.dashboard.signInPrompt}
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="nm-card space-y-1">
          <div className="text-xs text-[var(--nm-text-muted)] flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-[var(--nm-accent)]" />
            <span>{t.dashboard.overallProgress}</span>
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums">{overallMastery}%</div>
        </div>

        <div className="nm-card space-y-1">
          <div className="text-xs text-[var(--nm-text-muted)] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[var(--nm-secondary)]" />
            <span>{t.dashboard.completedLessons}</span>
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums">
            {completedCount} / {LESSONS.length}
          </div>
        </div>

        <div className="nm-card space-y-1">
          <div className="text-xs text-[var(--nm-text-muted)] flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span>{t.dashboard.quizAverage}</span>
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums">
            {attempts.length > 0 ? `${avgQuizPct}%` : '—'}
          </div>
        </div>

        <div className="nm-card space-y-1">
          <div className="text-xs text-[var(--nm-text-muted)] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.dashboard.studyTime}</span>
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums">{totalMinutes}m</div>
        </div>

        <div className="nm-card space-y-1 col-span-2 lg:col-span-1">
          <div className="text-xs text-[var(--nm-text-muted)] flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[var(--nm-purple)]" />
            <span>{t.dashboard.totalPoints}</span>
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums">{totalPoints}</div>
        </div>
      </div>

      {!hasAnyActivity ? (
        <div className="nm-card text-center py-10 space-y-4">
          <p className="text-sm text-[var(--nm-text-muted)] max-w-md mx-auto">
            {t.dashboard.emptyState}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openLesson('fund-osi-tcpip')}
              className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold"
            >
              {t.actions.startLearning}
            </button>
            <button
              type="button"
              onClick={() => setRoute('quizzes')}
              className="px-4 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-semibold hover:bg-[var(--nm-surface-subtle)]"
            >
              {t.quiz.startQuiz}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Performance Chart */}
          <section className="lg:col-span-2 nm-card space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold">{t.dashboard.performanceChart}</h3>
              <div className="flex flex-wrap items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500" />
                  {t.dashboard.excellentLegend}
                </span>
                <span className="inline-flex items-center gap-1 text-amber-500 font-medium">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
                  {t.dashboard.averageLegend}
                </span>
                <span className="inline-flex items-center gap-1 text-red-400 font-medium">
                  <span className="w-2.5 h-2.5 rounded-xs bg-red-500" />
                  {t.dashboard.improveLegend}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {academyScores.map(({ academy, avg, count }) => {
                const barColor =
                  avg === null
                    ? 'bg-[var(--nm-surface-subtle)]'
                    : avg >= 80
                      ? 'bg-emerald-500'
                      : avg >= 60
                        ? 'bg-amber-500'
                        : 'bg-red-500';
                const statusLabel =
                  avg === null
                    ? 'No attempts'
                    : avg >= 80
                      ? 'Excellent'
                      : avg >= 60
                        ? 'Average'
                        : 'Needs Review';

                return (
                  <div key={academy.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium truncate max-w-[60%]">
                        {academy.code}. {pickLang(academy.title, language)}
                      </span>
                      <span className="font-mono tabular-nums text-[var(--nm-text-muted)]">
                        {avg !== null ? `${avg}% (${count}) · ${statusLabel}` : statusLabel}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[var(--nm-surface-subtle)] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${barColor}`}
                        style={{ width: `${avg ?? 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Weak Topics, Achievements & Next Steps */}
          <aside className="space-y-6">
            <div className="nm-card space-y-3">
              <h3 className="text-sm font-bold">{t.dashboard.weakTopicsTitle}</h3>
              {weakTopics.length === 0 ? (
                <p className="text-xs text-[var(--nm-text-muted)]">
                  No weak topics detected in recent submissions.
                </p>
              ) : (
                <ul className="space-y-1.5 text-xs">
                  {weakTopics.map((wt) => (
                    <li
                      key={wt}
                      className="p-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-500 font-medium"
                    >
                      {wt}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="nm-card space-y-3">
              <h3 className="text-sm font-bold">{t.dashboard.achievementsTitle}</h3>
              {achievements.length === 0 ? (
                <p className="text-xs text-[var(--nm-text-muted)]">
                  Complete lessons or score 80%+ on an academy quiz to unlock badges and certificates.
                </p>
              ) : (
                <ul className="space-y-2">
                  {achievements.map((ach) => (
                    <li
                      key={ach.badgeId}
                      className="p-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)] flex items-center gap-2.5 text-xs"
                    >
                      <Award
                        className={`w-4 h-4 shrink-0 ${
                          ach.category === 'certificate' ? 'text-amber-400' : 'text-[var(--nm-accent)]'
                        }`}
                      />
                      <div>
                        <div className="font-semibold">{ach.title}</div>
                        <div className="text-[11px] text-[var(--nm-text-muted)] capitalize">
                          {ach.category}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {recommendedLessons.length > 0 && (
              <div className="nm-card space-y-2.5">
                <h3 className="text-sm font-bold">{t.dashboard.recommendedNext}</h3>
                {recommendedLessons.map((rl) => (
                  <button
                    key={rl.id}
                    type="button"
                    onClick={() => openLesson(rl.id)}
                    className="w-full p-2.5 rounded-lg border border-[var(--nm-border)] hover:border-[var(--nm-accent)] text-start text-xs flex items-center justify-between gap-2"
                  >
                    <span className="font-medium truncate">{pickLang(rl.title, language)}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" />
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
