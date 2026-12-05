import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Copy,
  Check,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  ArrowRight,
  Trash2,
  HelpCircle,
} from 'lucide-react';
import { getLessonById, LESSONS } from '../data/lessons';
import { pickLang } from '../lib/i18n';
import { useApp } from '../context/AppContext';

export const InteractiveLessonView: React.FC = () => {
  const {
    activeLessonId,
    openLesson,
    openCliLab,
    openQuizForAcademy,
    askAiTutor,
    language,
    t,
    progressMap,
    saveProgress,
    notes,
    addOrUpdateNote,
    removeNote,
  } = useApp();

  const lesson = getLessonById(activeLessonId) || LESSONS[0];
  const saved = progressMap[lesson.id];

  const [paused, setPaused] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(lesson.diagram.nodes[0]?.id || '');
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [activitySelections, setActivitySelections] = useState<Record<string, string>>({});
  const [activityChecked, setActivityChecked] = useState(false);
  const [kcChoice, setKcChoice] = useState<number | null>(null);
  const [kcSubmitted, setKcSubmitted] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Reset interactive state cleanly when switching lessons
  useEffect(() => {
    setPaused(false);
    setSelectedNodeId(lesson.diagram.nodes[0]?.id || '');
    setWalkthroughStep(0);
    setActivitySelections({});
    setActivityChecked(false);
    setKcChoice(null);
    setKcSubmitted(false);
  }, [lesson]);

  const lessonNotes = notes.filter((n) => n.lessonId === lesson.id);
  const isBookmarked = saved?.bookmarked || false;
  const isCompleted = saved?.status === 'completed';

  const kcCorrect = kcSubmitted && kcChoice === lesson.knowledgeCheck.correctIndex;
  const activityCorrectCount = lesson.interactiveActivity.items.filter(
    (it) => activitySelections[it.id] === it.category
  ).length;
  const activityAllCorrect =
    activityChecked && activityCorrectCount === lesson.interactiveActivity.items.length;

  const progressStepsDone =
    (selectedNodeId ? 1 : 0) +
    (walkthroughStep > 0 ? 1 : 0) +
    (activityAllCorrect ? 1 : 0) +
    (kcCorrect ? 1 : 0) +
    (isCompleted ? 1 : 0);
  const progressPct = isCompleted ? 100 : Math.min(95, Math.round((progressStepsDone / 5) * 100));

  const handleCopy = (cmd: string) => {
    void navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1500);
  };

  const handleToggleBookmark = () => {
    void saveProgress({
      lessonId: lesson.id,
      academyId: lesson.academyId,
      status: saved?.status || 'in_progress',
      currentStep: saved?.currentStep || 1,
      totalSteps: 5,
      bookmarked: !isBookmarked,
      cliCompleted: saved?.cliCompleted || false,
      knowledgeCheckPassed: saved?.knowledgeCheckPassed || kcCorrect,
    });
  };

  const handleKnowledgeCheckSubmit = () => {
    if (kcChoice === null) return;
    setKcSubmitted(true);
    const passed = kcChoice === lesson.knowledgeCheck.correctIndex;
    if (passed) {
      void saveProgress({
        lessonId: lesson.id,
        academyId: lesson.academyId,
        status: saved?.status === 'completed' ? 'completed' : 'in_progress',
        currentStep: 4,
        totalSteps: 5,
        bookmarked: isBookmarked,
        cliCompleted: saved?.cliCompleted || false,
        knowledgeCheckPassed: true,
      });
    }
  };

  const handleCompleteLesson = () => {
    void saveProgress({
      lessonId: lesson.id,
      academyId: lesson.academyId,
      status: 'completed',
      currentStep: 5,
      totalSteps: 5,
      bookmarked: isBookmarked,
      cliCompleted: saved?.cliCompleted || false,
      knowledgeCheckPassed: saved?.knowledgeCheckPassed || kcCorrect,
    });
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDraft.trim()) return;
    await addOrUpdateNote(lesson.id, noteDraft);
    setNoteDraft('');
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2000);
  };

  const selectedNode = lesson.diagram.nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="space-y-6">
      {/* Top Lesson Navigation Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 nm-card">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={lesson.id}
            onChange={(e) => openLesson(e.target.value)}
            aria-label="Select Interactive Lesson"
            className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm font-medium max-w-full"
          >
            {LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.moduleNumber}. {pickLang(l.title, language)}
              </option>
            ))}
          </select>
          <span className="text-xs text-[var(--nm-text-muted)]">
            {lesson.difficulty} · {lesson.durationMinutes} min
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? t.actions.resume : t.actions.pause}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleBookmark}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
              isBookmarked
                ? 'border-[var(--nm-accent)] text-[var(--nm-accent)] bg-[var(--nm-accent)]/10'
                : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
            }`}
          >
            {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>{isBookmarked ? t.actions.bookmarked : t.actions.bookmark}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              askAiTutor(
                `Help me with the lesson "${pickLang(lesson.title, language)}". Explain key concepts and common exam pitfalls.`
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg nm-btn-primary text-xs font-medium"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.actions.askAiTutor}</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="nm-card space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">{t.lesson.progress}</span>
          <span className="font-mono tabular-nums">
            {isCompleted ? `100% (${t.lesson.completedLabel})` : `${progressPct}%`}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[var(--nm-surface-subtle)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              backgroundColor: isCompleted ? '#16a34a' : 'var(--nm-accent)',
            }}
          />
        </div>
      </div>

      {paused && (
        <div className="nm-card border-amber-500/40 bg-amber-500/10 text-amber-500 flex items-center justify-between gap-4">
          <span className="text-sm font-medium">{t.lesson.pausedNotice}</span>
          <button
            type="button"
            onClick={() => setPaused(false)}
            className="px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-medium"
          >
            {t.actions.resume}
          </button>
        </div>
      )}

      {!paused && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main 2-column Learning Workspace */}
          <div className="lg:col-span-2 space-y-6">
            {/* 1. Introduction, Objectives & Simple Definition */}
            <article className="nm-card space-y-5">
              <h1 className="text-xl sm:text-2xl font-bold">{pickLang(lesson.title, language)}</h1>
              <p className="text-sm sm:text-base text-[var(--nm-text-muted)] leading-relaxed">
                {pickLang(lesson.introduction, language)}
              </p>

              <div className="space-y-2 pt-2 border-t border-[var(--nm-border)]">
                <h2 className="text-sm font-bold">{t.lesson.objectives}</h2>
                <ul className="space-y-1.5 text-sm text-[var(--nm-text-muted)]">
                  {lesson.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[var(--nm-secondary)] shrink-0 mt-0.5" />
                      <span>{pickLang(obj, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[var(--nm-surface-subtle)] space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wide text-[var(--nm-accent)]">
                  {t.lesson.simpleDef}
                </h2>
                <p className="text-sm leading-relaxed">{pickLang(lesson.simpleDefinition, language)}</p>
              </div>

              {/* 4. Detailed Explanation */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold">{t.lesson.detailedExp}</h2>
                {lesson.detailedExplanation.map((p, i) => (
                  <p key={i} className="text-sm text-[var(--nm-text-muted)] leading-relaxed">
                    {pickLang(p, language)}
                  </p>
                ))}
              </div>
            </article>

            {/* 5. Interactive Visual Diagram */}
            <section className="nm-card space-y-4">
              <div>
                <h2 className="text-base font-bold">{pickLang(lesson.diagram.title, language)}</h2>
                <p className="text-xs text-[var(--nm-text-muted)]">{t.lesson.clickNodeHint}</p>
              </div>

              <div className="relative w-full overflow-x-auto rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] p-4">
                <svg viewBox="0 0 600 220" className="w-full min-w-[380px] h-auto">
                  {lesson.diagram.links.map((lk, idx) => {
                    const fromNode = lesson.diagram.nodes.find((n) => n.id === lk.from);
                    const toNode = lesson.diagram.nodes.find((n) => n.id === lk.to);
                    if (!fromNode || !toNode) return null;
                    const x1 = (fromNode.x / 100) * 600;
                    const y1 = (fromNode.y / 100) * 220;
                    const x2 = (toNode.x / 100) * 600;
                    const y2 = (toNode.y / 100) * 220;
                    return (
                      <g key={idx}>
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="var(--nm-secondary)"
                          strokeWidth="2.5"
                          strokeDasharray="6 4"
                        />
                        {lk.label && (
                          <text
                            x={(x1 + x2) / 2}
                            y={(y1 + y2) / 2 - 6}
                            textAnchor="middle"
                            fill="var(--nm-text-muted)"
                            fontSize="10"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {lk.label}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {lesson.diagram.nodes.map((node) => {
                    const cx = (node.x / 100) * 600;
                    const cy = (node.y / 100) * 220;
                    const isSelected = node.id === selectedNodeId;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={cx - 88}
                          y={cy - 22}
                          width={176}
                          height={44}
                          rx={8}
                          fill={isSelected ? node.color : 'var(--nm-surface)'}
                          stroke={isSelected ? '#ffffff' : node.color}
                          strokeWidth={isSelected ? 2.5 : 1.5}
                        />
                        <text
                          x={cx}
                          y={cy - 3}
                          textAnchor="middle"
                          fill={isSelected ? '#ffffff' : 'var(--nm-text)'}
                          fontSize="11"
                          fontWeight="700"
                        >
                          {node.label}
                        </text>
                        {node.sublabel && (
                          <text
                            x={cx}
                            y={cy + 12}
                            textAnchor="middle"
                            fill={isSelected ? '#e2e8f0' : 'var(--nm-text-muted)'}
                            fontSize="9"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {node.sublabel}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {selectedNode && (
                <div className="p-3.5 rounded-lg border border-[var(--nm-accent)]/40 bg-[var(--nm-accent)]/10 text-sm">
                  <span className="font-bold">{selectedNode.label}: </span>
                  <span>{pickLang(selectedNode.explanation, language)}</span>
                </div>
              )}
            </section>

            {/* 6. Real-World Examples & 7. Step-by-Step Walkthrough */}
            <section className="nm-card space-y-4">
              <h2 className="text-base font-bold">{t.lesson.realWorld}</h2>
              {lesson.realWorldExamples.map((ex, i) => (
                <p key={i} className="text-sm text-[var(--nm-text-muted)]">
                  {pickLang(ex, language)}
                </p>
              ))}

              <div className="pt-3 border-t border-[var(--nm-border)] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold">{pickLang(lesson.stepByStepExample.title, language)}</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setWalkthroughStep((s) =>
                        s + 1 >= lesson.stepByStepExample.steps.length ? 0 : s + 1
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.actions.replay}</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {lesson.stepByStepExample.steps.map((st, idx) => (
                    <div
                      key={idx}
                      onClick={() => setWalkthroughStep(idx)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        walkthroughStep === idx
                          ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)]/10'
                          : 'border-[var(--nm-border)]'
                      }`}
                    >
                      <div className="font-semibold text-sm">{pickLang(st.stepTitle, language)}</div>
                      <p className="text-xs text-[var(--nm-text-muted)] mt-1">
                        {pickLang(st.detail, language)}
                      </p>
                      {st.command && (
                        <div className="mt-2 flex items-center justify-between gap-2 px-3 py-1.5 rounded bg-slate-950 text-cyan-300 font-mono text-xs">
                          <code>{st.command}</code>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(st.command!);
                            }}
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                          >
                            {copiedCmd === st.command ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>{t.actions.copied}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{t.actions.copy}</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 8. Interactive Hands-On Activity */}
            <section className="nm-card space-y-4">
              <div>
                <h2 className="text-base font-bold">{pickLang(lesson.interactiveActivity.title, language)}</h2>
                <p className="text-xs text-[var(--nm-text-muted)]">
                  {pickLang(lesson.interactiveActivity.instruction, language)}
                </p>
              </div>

              <div className="space-y-3">
                {lesson.interactiveActivity.items.map((item) => {
                  const chosen = activitySelections[item.id] || '';
                  const isItemRight = activityChecked && chosen === item.category;
                  const isItemWrong = activityChecked && chosen !== item.category;

                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isItemRight
                          ? 'border-emerald-500/60 bg-emerald-500/10'
                          : isItemWrong
                            ? 'border-red-500/60 bg-red-500/10'
                            : 'border-[var(--nm-border)]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div className="text-xs text-[var(--nm-text-muted)]">
                          {pickLang(item.detail, language)}
                        </div>
                      </div>
                      <select
                        value={chosen}
                        onChange={(e) => {
                          setActivityChecked(false);
                          setActivitySelections((prev) => ({ ...prev, [item.id]: e.target.value }));
                        }}
                        className="px-3 py-1.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-medium"
                      >
                        <option value="">-- Select --</option>
                        {lesson.interactiveActivity.categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {pickLang(cat.label, language)}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActivityChecked(true)}
                  className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-medium"
                >
                  {t.actions.submit}
                </button>
                {activityChecked && (
                  <span
                    className={`text-xs font-semibold ${
                      activityAllCorrect ? 'text-emerald-500' : 'text-amber-500'
                    }`}
                  >
                    {activityCorrectCount} / {lesson.interactiveActivity.items.length} Correct
                  </span>
                )}
              </div>
            </section>

            {/* 9. Knowledge Check */}
            <section className="nm-card space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[var(--nm-accent)]" />
                <h2 className="text-base font-bold">{t.lesson.knowledgeCheck}</h2>
              </div>
              <p className="text-sm font-medium">{pickLang(lesson.knowledgeCheck.question, language)}</p>

              <div className="space-y-2">
                {lesson.knowledgeCheck.options.map((opt, idx) => {
                  const selected = kcChoice === idx;
                  const isCorrectOpt = idx === lesson.knowledgeCheck.correctIndex;
                  let style = 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]';
                  if (kcSubmitted) {
                    if (isCorrectOpt) style = 'border-emerald-500 bg-emerald-500/15';
                    else if (selected) style = 'border-red-500 bg-red-500/15';
                  } else if (selected) {
                    style = 'border-[var(--nm-accent)] bg-[var(--nm-accent)]/15';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setKcChoice(idx);
                        setKcSubmitted(false);
                      }}
                      className={`w-full text-start px-3.5 py-2.5 rounded-lg border text-sm transition-colors ${style}`}
                    >
                      {pickLang(opt, language)}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleKnowledgeCheckSubmit}
                  disabled={kcChoice === null}
                  className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-medium disabled:opacity-50"
                >
                  {t.actions.submit}
                </button>
                {kcSubmitted && (
                  <div
                    className={`text-xs font-medium ${
                      kcCorrect ? 'text-emerald-500' : 'text-red-400'
                    }`}
                  >
                    {kcCorrect ? t.quiz.correctBanner : t.quiz.incorrectBanner}:{' '}
                    {pickLang(lesson.knowledgeCheck.explanation, language)}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Sidebar: CLI Integration, Assessment, Summary & Notes */}
          <aside className="space-y-6">
            {/* 10. Cisco CLI Practice & 11. Final Assessment */}
            <div className="nm-card space-y-3">
              {lesson.cliLabId && (
                <button
                  type="button"
                  onClick={() => openCliLab(lesson.cliLabId!)}
                  className="w-full py-2.5 px-4 rounded-lg border border-[var(--nm-secondary)] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[var(--nm-secondary)]/10"
                >
                  <Terminal className="w-4 h-4 text-[var(--nm-secondary)]" />
                  <span>{t.lesson.cliPractice}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => openQuizForAcademy(lesson.finalAssessmentQuizId)}
                className="w-full py-2.5 px-4 rounded-lg border border-[var(--nm-border)] text-sm font-medium hover:bg-[var(--nm-surface-subtle)]"
              >
                {t.lesson.finalAssessment}
              </button>

              <button
                type="button"
                onClick={handleCompleteLesson}
                className={`w-full py-2.5 px-4 rounded-lg text-sm font-medium flex items-center justify-center gap-2 ${
                  isCompleted ? 'bg-emerald-600 text-white' : 'nm-btn-primary'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? t.lesson.completedLabel : t.lesson.markComplete}</span>
              </button>
            </div>

            {/* 12. Lesson Summary & 13. Next Recommended */}
            <div className="nm-card space-y-3">
              <h3 className="text-sm font-bold">{t.lesson.summary}</h3>
              <p className="text-xs text-[var(--nm-text-muted)] leading-relaxed">
                {pickLang(lesson.summary, language)}
              </p>

              {lesson.nextLessonId && (
                <button
                  type="button"
                  onClick={() => openLesson(lesson.nextLessonId!)}
                  className="w-full mt-2 py-2 px-3 rounded-lg bg-[var(--nm-surface-subtle)] hover:bg-[var(--nm-accent)]/15 text-xs font-semibold flex items-center justify-between"
                >
                  <span>{t.lesson.nextRecommended}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              )}
            </div>

            {/* Personal Study Notes */}
            <div className="nm-card space-y-3">
              <h3 className="text-sm font-bold">{t.lesson.notesTitle}</h3>
              <form onSubmit={handleSaveNote} className="space-y-2">
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder={t.lesson.notesPlaceholder}
                  className="w-full p-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
                />
                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg nm-btn-primary text-xs font-medium"
                  >
                    {t.lesson.saveNote}
                  </button>
                  {noteSavedToast && (
                    <span className="text-xs text-emerald-500 font-medium">Saved</span>
                  )}
                </div>
              </form>

              {lessonNotes.length > 0 && (
                <ul className="space-y-2 pt-2 border-t border-[var(--nm-border)]">
                  {lessonNotes.map((n) => (
                    <li
                      key={n.id}
                      className="p-2.5 rounded-lg bg-[var(--nm-surface-subtle)] text-xs flex items-start justify-between gap-2"
                    >
                      <span className="whitespace-pre-wrap">{n.content}</span>
                      <button
                        type="button"
                        onClick={() => void removeNote(n.id)}
                        className="text-red-400 hover:text-red-300 shrink-0"
                        aria-label={t.actions.remove}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
