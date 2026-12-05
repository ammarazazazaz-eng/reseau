import React, { useState } from 'react';
import { BookOpen, ChevronRight, Award, Clock, CheckCircle2 } from 'lucide-react';
import { ACADEMIES } from '../data/academies';
import { getLessonsForAcademy } from '../data/lessons';
import { pickLang } from '../lib/i18n';
import { useApp } from '../context/AppContext';
import type { Academy, SkillLevel } from '../types';

export const AcademiesCatalog: React.FC = () => {
  const { language, t, openLesson, openQuizForAcademy, progressMap, cmsCourses } = useApp();
  const [filter, setFilter] = useState<'all' | SkillLevel>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleAcademies = ACADEMIES.filter((a) => filter === 'all' || a.level === filter);

  const getAcademyProgress = (academyId: string) => {
    const lessons = getLessonsForAcademy(academyId);
    if (lessons.length === 0) return 0;
    const completed = lessons.filter((l) => progressMap[l.id]?.status === 'completed').length;
    return Math.round((completed / lessons.length) * 100);
  };

  const renderDifficultyLabel = (lvl: SkillLevel) => {
    if (lvl === 'beginner') return t.academies.beginner;
    if (lvl === 'intermediate') return t.academies.intermediate;
    return t.academies.advanced;
  };

  const handleOpenAcademyLesson = (academy: Academy) => {
    const lessons = getLessonsForAcademy(academy.id);
    if (lessons.length > 0) {
      openLesson(lessons[0].id);
    } else {
      openQuizForAcademy(academy.id);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="nm-section-title font-bold">{t.academies.title}</h2>
          <p className="text-sm text-[var(--nm-text-muted)] max-w-2xl">{t.academies.subtitle}</p>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--nm-surface-subtle)] border border-[var(--nm-border)] self-start">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                filter === lvl
                  ? 'bg-[var(--nm-accent)] text-white'
                  : 'text-[var(--nm-text-muted)] hover:text-[var(--nm-text)]'
              }`}
            >
              {lvl === 'all' ? t.academies.filterAll : renderDifficultyLabel(lvl)}
            </button>
          ))}
        </div>
      </div>

      <div className="nm-academy-grid">
        {visibleAcademies.map((academy) => {
          const pct = getAcademyProgress(academy.id);
          const lessons = getLessonsForAcademy(academy.id);
          const isExpanded = expandedId === academy.id;

          return (
            <article
              key={academy.id}
              className="nm-card nm-card-interactive flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {academy.image && (
                  <div className="aspect-video w-full overflow-hidden rounded-lg bg-[var(--nm-surface-subtle)]">
                    <img
                      src={academy.image}
                      alt={pickLang(academy.title, language)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="text-xs text-[var(--nm-text-muted)] flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-semibold text-[var(--nm-accent)]">
                    Academy {academy.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{renderDifficultyLabel(academy.level)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{academy.topicsCount} topics</span>
                </div>

                <h3 className="text-base font-bold leading-snug">
                  {pickLang(academy.title, language)}
                </h3>

                <p className="text-sm text-[var(--nm-text-muted)] leading-relaxed">
                  {pickLang(academy.description, language)}
                </p>

                <div className="flex items-center justify-between text-xs text-[var(--nm-text-muted)] pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[var(--nm-secondary)]" />
                    {academy.examAlignment}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {academy.estimatedHours}h
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--nm-text-muted)]">{t.lesson.progress}</span>
                    <span className="font-mono tabular-nums">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--nm-surface-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: 'var(--nm-accent)' }}
                    />
                  </div>
                </div>

                {/* Expandable Topic Syllabus */}
                {isExpanded && (
                  <div className="pt-2 border-t border-[var(--nm-border)] space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--nm-text-muted)]">
                      {t.academies.topicsCovered}
                    </p>
                    <ul className="grid grid-cols-1 gap-1 text-xs text-[var(--nm-text-muted)]">
                      {academy.topics.map((topic, idx) => (
                        <li key={topic} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[var(--nm-secondary)] shrink-0" />
                          <span>
                            {idx + 1}. {topic}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--nm-border)]">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : academy.id)}
                  className="text-xs font-medium text-[var(--nm-text-muted)] hover:text-[var(--nm-text)] py-1.5 px-2 rounded-md whitespace-nowrap"
                >
                  {isExpanded ? t.actions.close : `${t.academies.topicsCovered} (${academy.topics.length})`}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openQuizForAcademy(academy.id)}
                    className="py-1.5 px-3 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)] whitespace-nowrap"
                  >
                    Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenAcademyLesson(academy)}
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg nm-btn-primary text-xs font-medium whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{lessons.length > 0 ? t.academies.openLesson : t.actions.startLearning}</span>
                    <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* CMS Published Courses from Firestore */}
      {cmsCourses.length > 0 && (
        <div className="space-y-3 pt-4">
          <h3 className="text-base font-bold">Instructor-Published Modules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cmsCourses.map((c) => (
              <div key={c.id} className="nm-card space-y-2">
                <div className="text-xs text-[var(--nm-text-muted)]">
                  {c.academyId.toUpperCase()} · {c.difficulty}
                </div>
                <h4 className="font-bold">
                  {language === 'ar' ? c.titleAr : language === 'fr' ? c.titleFr : c.titleEn}
                </h4>
                <p className="text-sm text-[var(--nm-text-muted)]">{c.descriptionEn}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
