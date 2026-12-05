import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Clock,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  Play,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ACADEMIES } from '../data/academies';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { pickLang } from '../lib/i18n';
import { useApp } from '../context/AppContext';
import type { QuizQuestion, SkillLevel } from '../types';

type QuizMode = 'learning' | 'exam' | 'challenge';
type EvalStatus = 'correct' | 'partial' | 'incorrect';

interface AnswerEval {
  status: EvalStatus;
  earned: number;
  max: number;
  detail: string;
}

export const QuizEngine: React.FC = () => {
  const {
    language,
    t,
    activeQuizAcademyId,
    cmsQuestions,
    attempts,
    submitQuizAttempt,
    openLesson,
  } = useApp();

  const [academyFilter, setAcademyFilter] = useState<string>(activeQuizAcademyId || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | SkillLevel>('all');
  const [mode, setMode] = useState<QuizMode>('learning');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Answers state per question ID
  const [singleChoice, setSingleChoice] = useState<Record<string, number>>({});
  const [multiChoice, setMultiChoice] = useState<Record<string, number[]>>({});
  const [textAnswer, setTextAnswer] = useState<Record<string, string>>({});
  const [pairAnswer, setPairAnswer] = useState<Record<string, Record<string, string>>>({});
  const [orderAnswer, setOrderAnswer] = useState<Record<string, string[]>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, AnswerEval>>({});

  useEffect(() => {
    setAcademyFilter(activeQuizAcademyId || 'all');
  }, [activeQuizAcademyId]);

  const combinedBank: QuizQuestion[] = useMemo(() => {
    const mappedCms: QuizQuestion[] = cmsQuestions.map((cq) => ({
      id: `cms-${cq.id}`,
      academyId: cq.academyId,
      topicTag: 'Custom Assessment',
      type: cq.type === 'cli_command' ? 'cli_completion' : cq.type,
      difficulty: cq.difficulty,
      points: 10,
      prompt: { en: cq.promptEn, ar: cq.promptAr, fr: cq.promptFr },
      hint: { en: 'Review academy concepts carefully.', ar: 'راجع مفاهيم الأكاديمية بدقة.', fr: 'Révisez les notions clés.' },
      explanation: { en: cq.explanationEn || `Expected: ${cq.correctAnswer}`, ar: cq.explanationEn || `الإجابة: ${cq.correctAnswer}`, fr: cq.explanationEn || `Réponse: ${cq.correctAnswer}` },
      options: cq.options.length > 0 ? cq.options.map((o) => ({ en: o, ar: o, fr: o })) : undefined,
      correctOptionIndex:
        cq.options.length > 0
          ? Math.max(0, cq.options.findIndex((o) => o.toLowerCase() === cq.correctAnswer.toLowerCase()))
          : undefined,
      acceptedAnswers: cq.options.length === 0 ? [cq.correctAnswer] : undefined,
    }));

    return [...QUIZ_QUESTIONS, ...mappedCms];
  }, [cmsQuestions]);

  const activeQuestions = useMemo(() => {
    const filtered = combinedBank.filter(
      (q) =>
        (academyFilter === 'all' || q.academyId === academyFilter) &&
        (difficultyFilter === 'all' || q.difficulty === difficultyFilter)
    );
    return filtered.length > 0 ? filtered : combinedBank.slice(0, 8);
  }, [combinedBank, academyFilter, difficultyFilter]);

  // Timer effect
  useEffect(() => {
    if (!started || finished) return;
    const id = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
      if (mode === 'challenge') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(id);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [started, finished, mode]);

  // Auto-finish when challenge timer expires
  useEffect(() => {
    if (started && !finished && mode === 'challenge' && secondsLeft === 0) {
      handleFinalizeQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, started, finished, mode]);

  const evaluateQuestion = (q: QuizQuestion): AnswerEval => {
    if (
      q.type === 'mcq' ||
      q.type === 'true_false' ||
      q.type === 'subnet_challenge' ||
      q.type === 'diagram_interpretation' ||
      q.type === 'troubleshooting'
    ) {
      const chosen = singleChoice[q.id];
      const ok = chosen !== undefined && chosen === q.correctOptionIndex;
      return {
        status: ok ? 'correct' : 'incorrect',
        earned: ok ? q.points : 0,
        max: q.points,
        detail: ok ? t.quiz.correctBanner : t.quiz.incorrectBanner,
      };
    }

    if (q.type === 'multiple_select') {
      const chosen = multiChoice[q.id] || [];
      const expected = q.correctOptionIndices || [];
      const hits = chosen.filter((c) => expected.includes(c)).length;
      const wrong = chosen.filter((c) => !expected.includes(c)).length;
      if (hits === expected.length && wrong === 0) {
        return { status: 'correct', earned: q.points, max: q.points, detail: t.quiz.correctBanner };
      }
      if (hits > 0 && (hits < expected.length || wrong > 0)) {
        const partialPts = Math.max(1, Math.round((Math.max(0, hits - wrong * 0.5) / expected.length) * q.points));
        return {
          status: 'partial',
          earned: partialPts,
          max: q.points,
          detail: `${hits}/${expected.length} correct options matched (${wrong} extra).`,
        };
      }
      return { status: 'incorrect', earned: 0, max: q.points, detail: t.quiz.incorrectBanner };
    }

    if (
      q.type === 'fill_blank' ||
      q.type === 'ip_calc' ||
      q.type === 'cli_completion' ||
      q.type === 'config_challenge'
    ) {
      const raw = (textAnswer[q.id] || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const ok = (q.acceptedAnswers || []).some((a) => a.toLowerCase() === raw);
      return {
        status: ok ? 'correct' : 'incorrect',
        earned: ok ? q.points : 0,
        max: q.points,
        detail: ok ? t.quiz.correctBanner : t.quiz.incorrectBanner,
      };
    }

    if (q.type === 'matching' || q.type === 'drag_drop') {
      const pairs = q.pairs || [];
      const chosenMap = pairAnswer[q.id] || {};
      const hits = pairs.filter((p) => chosenMap[p.left] === p.right).length;
      if (hits === pairs.length && pairs.length > 0) {
        return { status: 'correct', earned: q.points, max: q.points, detail: t.quiz.correctBanner };
      }
      if (hits > 0) {
        return {
          status: 'partial',
          earned: Math.round((hits / pairs.length) * q.points),
          max: q.points,
          detail: `${hits} / ${pairs.length} pairs matched accurately.`,
        };
      }
      return { status: 'incorrect', earned: 0, max: q.points, detail: t.quiz.incorrectBanner };
    }

    if (q.type === 'ordering') {
      const expected = q.correctOrder || [];
      const current = orderAnswer[q.id] || [...expected].reverse();
      const hits = expected.filter((item, idx) => current[idx] === item).length;
      if (hits === expected.length) {
        return { status: 'correct', earned: q.points, max: q.points, detail: t.quiz.correctBanner };
      }
      if (hits > 0) {
        return {
          status: 'partial',
          earned: Math.round((hits / expected.length) * q.points),
          max: q.points,
          detail: `${hits} / ${expected.length} items in the correct position.`,
        };
      }
      return { status: 'incorrect', earned: 0, max: q.points, detail: t.quiz.incorrectBanner };
    }

    return { status: 'incorrect', earned: 0, max: q.points, detail: '' };
  };

  const startNewQuiz = () => {
    // Initialize default scrambled order for ordering questions
    const initialOrders: Record<string, string[]> = {};
    activeQuestions.forEach((q) => {
      if (q.type === 'ordering' && q.correctOrder) {
        initialOrders[q.id] = [...q.correctOrder].reverse();
      }
    });
    setOrderAnswer(initialOrders);
    setSingleChoice({});
    setMultiChoice({});
    setTextAnswer({});
    setPairAnswer({});
    setShowHint({});
    setCheckedQuestions({});
    setCurrentIdx(0);
    setElapsedSeconds(0);
    setSecondsLeft(activeQuestions.length * 45);
    setFinished(false);
    setStarted(true);
  };

  const handleCheckCurrent = () => {
    const q = activeQuestions[currentIdx];
    const result = evaluateQuestion(q);
    setCheckedQuestions((prev) => ({ ...prev, [q.id]: result }));
  };

  const handleRetryCurrent = () => {
    const q = activeQuestions[currentIdx];
    setCheckedQuestions((prev) => {
      const copy = { ...prev };
      delete copy[q.id];
      return copy;
    });
  };

  const handleFinalizeQuiz = () => {
    const finalMap: Record<string, AnswerEval> = {};
    let totalScore = 0;
    let maxScore = 0;
    const weakSet = new Set<string>();

    activeQuestions.forEach((q) => {
      const ev = evaluateQuestion(q);
      finalMap[q.id] = ev;
      totalScore += ev.earned;
      maxScore += ev.max;
      if (ev.status !== 'correct') {
        weakSet.add(q.topicTag);
      }
    });

    setCheckedQuestions(finalMap);
    setFinished(true);

    const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    void submitQuizAttempt({
      quizId: `quiz_${academyFilter}_${mode}`,
      academyId: academyFilter === 'all' ? 'general' : academyFilter,
      mode,
      score: totalScore,
      maxScore,
      percentage,
      durationSeconds: elapsedSeconds,
      weakTopics: Array.from(weakSet),
    });
  };

  const moveOrderItem = (qId: string, index: number, delta: -1 | 1) => {
    const q = activeQuestions.find((item) => item.id === qId);
    const list = [...(orderAnswer[qId] || q?.correctOrder || [])];
    const target = index + delta;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    setOrderAnswer((prev) => ({ ...prev, [qId]: list }));
  };

  // Pre-start configuration lobby
  if (!started) {
    return (
      <div className="space-y-6">
        <div className="nm-card space-y-5">
          <div>
            <h2 className="nm-section-title font-bold">{t.quiz.title}</h2>
            <p className="text-sm text-[var(--nm-text-muted)]">{t.quiz.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold block mb-1.5">{t.quiz.selectAcademy}</label>
              <select
                value={academyFilter}
                onChange={(e) => setAcademyFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm"
              >
                <option value="all">{t.academies.filterAll} ({combinedBank.length} Qs)</option>
                {ACADEMIES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code}. {pickLang(a.title, language)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1.5">{t.quiz.selectDifficulty}</label>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as 'all' | SkillLevel)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm"
              >
                <option value="all">{t.academies.filterAll}</option>
                <option value="beginner">{t.academies.beginner}</option>
                <option value="intermediate">{t.academies.intermediate}</option>
                <option value="advanced">{t.academies.advanced}</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1.5">Mode</label>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[var(--nm-surface-subtle)] border border-[var(--nm-border)]">
                {(['learning', 'exam', 'challenge'] as QuizMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`py-1.5 px-2 rounded-md text-xs font-medium capitalize truncate ${
                      mode === m ? 'bg-[var(--nm-accent)] text-white' : 'text-[var(--nm-text-muted)]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--nm-border)]">
            <div className="text-xs text-[var(--nm-text-muted)]">
              {mode === 'learning' && t.quiz.modeLearning}
              {mode === 'exam' && t.quiz.modeExam}
              {mode === 'challenge' && t.quiz.modeChallenge}
              {' · '}
              <span className="font-mono tabular-nums">{activeQuestions.length} Questions</span>
            </div>

            <button
              type="button"
              onClick={startNewQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg nm-btn-primary text-sm font-semibold"
            >
              <Play className="w-4 h-4" />
              <span>{t.quiz.startQuiz}</span>
            </button>
          </div>
        </div>

        {/* Quiz History */}
        {attempts.length > 0 && (
          <div className="nm-card space-y-3">
            <h3 className="text-base font-bold">{t.quiz.quizHistory}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--nm-border)] text-xs text-[var(--nm-text-muted)] text-start">
                    <th className="py-2 pe-4 text-start">Academy</th>
                    <th className="py-2 pe-4 text-start">Mode</th>
                    <th className="py-2 pe-4 text-end">Score</th>
                    <th className="py-2 text-end">Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.slice(0, 6).map((att) => (
                    <tr key={att.id} className="border-b border-[var(--nm-border)]/60">
                      <td className="py-2 pe-4 uppercase font-mono text-xs">{att.academyId}</td>
                      <td className="py-2 pe-4 capitalize text-xs">{att.mode}</td>
                      <td className="py-2 pe-4 text-end font-mono tabular-nums">
                        {att.score}/{att.maxScore}
                      </td>
                      <td
                        className={`py-2 text-end font-mono font-semibold tabular-nums ${
                          att.percentage >= 80
                            ? 'text-emerald-500'
                            : att.percentage >= 60
                              ? 'text-amber-500'
                              : 'text-red-400'
                        }`}
                      >
                        {att.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Final Performance Report
  if (finished) {
    const evals = Object.values(checkedQuestions);
    const totalScore = evals.reduce((s, e) => s + e.earned, 0);
    const maxScore = evals.reduce((s, e) => s + e.max, 0);
    const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    const incorrectQuestions = activeQuestions.filter((q) => checkedQuestions[q.id]?.status !== 'correct');
    const weakTopics = Array.from(new Set(incorrectQuestions.map((q) => q.topicTag)));

    return (
      <div className="space-y-6">
        <div className="nm-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="nm-section-title font-bold">{t.quiz.finalReport}</h2>
              <p className="text-xs text-[var(--nm-text-muted)]">
                Mode: {mode} · Duration: <span className="font-mono tabular-nums">{elapsedSeconds}s</span>
              </p>
            </div>
            <div
              className={`px-4 py-2 rounded-lg font-mono text-xl font-bold tabular-nums ${
                pct >= 80
                  ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/40'
                  : pct >= 60
                    ? 'bg-amber-500/15 text-amber-500 border border-amber-500/40'
                    : 'bg-red-500/15 text-red-400 border border-red-500/40'
              }`}
            >
              {pct}% ({totalScore}/{maxScore})
            </div>
          </div>

          {weakTopics.length > 0 && (
            <div className="p-4 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-2">
              <h3 className="text-sm font-bold text-amber-500">{t.quiz.weakTopics}</h3>
              <p className="text-xs text-[var(--nm-text)]">{weakTopics.join(' · ')}</p>
              <button
                type="button"
                onClick={() => openLesson('fund-osi-tcpip')}
                className="text-xs font-semibold text-[var(--nm-accent)] underline"
              >
                {t.quiz.recommendation}
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startNewQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.actions.retry}</span>
            </button>
            <button
              type="button"
              onClick={() => setStarted(false)}
              className="px-4 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
            >
              Back to Quiz Setup
            </button>
          </div>
        </div>

        {/* Review Incorrect Questions */}
        {incorrectQuestions.length > 0 && (
          <div className="nm-card space-y-4">
            <h3 className="text-base font-bold">{t.quiz.reviewIncorrect}</h3>
            <div className="space-y-4">
              {incorrectQuestions.map((q) => {
                const ev = checkedQuestions[q.id];
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-lg border space-y-2 ${
                      ev?.status === 'partial'
                        ? 'border-amber-500/50 bg-amber-500/10'
                        : 'border-red-500/50 bg-red-500/10'
                    }`}
                  >
                    <div className="text-xs font-semibold uppercase">
                      {ev?.status === 'partial' ? t.quiz.partialBanner : t.quiz.incorrectBanner} · {q.topicTag}
                    </div>
                    <p className="text-sm font-medium">{pickLang(q.prompt, language)}</p>
                    <p className="text-xs text-[var(--nm-text-muted)]">
                      {pickLang(q.explanation, language)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  const currentQ = activeQuestions[currentIdx];
  const currentEval = checkedQuestions[currentQ.id];
  const rightChoices = currentQ.pairs ? currentQ.pairs.map((p) => p.right) : [];

  return (
    <div className="space-y-5">
      {/* Top Status & Question Navigation Bar */}
      <div className="nm-card flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono font-bold tabular-nums">
            {t.quiz.questionOf} {currentIdx + 1} / {activeQuestions.length}
          </span>
          <span className="text-[var(--nm-text-muted)]">
            {currentQ.type.replace('_', ' ')} · {currentQ.difficulty} · {currentQ.points} pts
          </span>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'challenge' && (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-amber-500 tabular-nums">
              <Clock className="w-4 h-4" />
              {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
            </span>
          )}
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="text-xs text-[var(--nm-text-muted)] hover:text-[var(--nm-text)]"
          >
            Exit
          </button>
        </div>
      </div>

      {/* Question Navigator Pills */}
      <div className="flex flex-wrap gap-1.5">
        {activeQuestions.map((q, idx) => {
          const ev = checkedQuestions[q.id];
          let cls = 'border-[var(--nm-border)] bg-[var(--nm-surface)]';
          if (idx === currentIdx) cls = 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white';
          else if (ev?.status === 'correct') cls = 'border-emerald-500 bg-emerald-500/20 text-emerald-500';
          else if (ev?.status === 'partial') cls = 'border-amber-500 bg-amber-500/20 text-amber-500';
          else if (ev?.status === 'incorrect') cls = 'border-red-500 bg-red-500/20 text-red-400';

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`w-8 h-8 rounded-md border text-xs font-mono font-bold tabular-nums ${cls}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="nm-card space-y-5">
        {/* Optional Diagram / Troubleshooting Context */}
        {currentQ.diagramContext && (
          <div className="p-4 rounded-lg bg-[var(--nm-surface-subtle)] border border-[var(--nm-border)] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {currentQ.diagramContext.nodes.map((n) => (
                <div key={n.name} className="p-2.5 rounded bg-[var(--nm-surface)] border border-[var(--nm-border)]">
                  <div className="text-xs font-bold">{n.name}</div>
                  {n.ip && <div className="text-xs font-mono text-[var(--nm-secondary)]">{n.ip}</div>}
                  <div className="text-[11px] text-[var(--nm-text-muted)]">{n.role}</div>
                </div>
              ))}
            </div>
            <p className="text-xs font-medium text-amber-500">{currentQ.diagramContext.issueSummary}</p>
          </div>
        )}

        <h3 className="text-base sm:text-lg font-bold leading-snug">
          {pickLang(currentQ.prompt, language)}
        </h3>

        {/* Render Question Input by Type */}
        {(currentQ.type === 'mcq' ||
          currentQ.type === 'true_false' ||
          currentQ.type === 'subnet_challenge' ||
          currentQ.type === 'diagram_interpretation' ||
          currentQ.type === 'troubleshooting') &&
          currentQ.options && (
            <div className="space-y-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = singleChoice[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSingleChoice((p) => ({ ...p, [currentQ.id]: idx }))}
                    className={`w-full text-start px-4 py-3 rounded-lg border text-sm transition-colors ${
                      isSelected
                        ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)]/15 font-medium'
                        : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
                    }`}
                  >
                    {pickLang(opt, language)}
                  </button>
                );
              })}
            </div>
          )}

        {currentQ.type === 'multiple_select' && currentQ.options && (
          <div className="space-y-2">
            {currentQ.options.map((opt, idx) => {
              const arr = multiChoice[currentQ.id] || [];
              const checked = arr.includes(idx);
              return (
                <label
                  key={idx}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm cursor-pointer ${
                    checked
                      ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)]/15'
                      : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const next = checked ? arr.filter((i) => i !== idx) : [...arr, idx];
                      setMultiChoice((p) => ({ ...p, [currentQ.id]: next }));
                    }}
                  />
                  <span>{pickLang(opt, language)}</span>
                </label>
              );
            })}
          </div>
        )}

        {(currentQ.type === 'fill_blank' ||
          currentQ.type === 'ip_calc' ||
          currentQ.type === 'cli_completion' ||
          currentQ.type === 'config_challenge') && (
          <div>
            <input
              type="text"
              value={textAnswer[currentQ.id] || ''}
              onChange={(e) => setTextAnswer((p) => ({ ...p, [currentQ.id]: e.target.value }))}
              placeholder="Type your exact engineering answer..."
              className="w-full px-4 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
            />
          </div>
        )}

        {(currentQ.type === 'matching' || currentQ.type === 'drag_drop') && currentQ.pairs && (
          <div className="space-y-3">
            {currentQ.pairs.map((pair) => {
              const selectedMap = pairAnswer[currentQ.id] || {};
              return (
                <div
                  key={pair.left}
                  className="p-3 rounded-lg border border-[var(--nm-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-sm font-semibold">{pair.left}</span>
                  <select
                    value={selectedMap[pair.left] || ''}
                    onChange={(e) =>
                      setPairAnswer((p) => ({
                        ...p,
                        [currentQ.id]: { ...(p[currentQ.id] || {}), [pair.left]: e.target.value },
                      }))
                    }
                    className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-medium"
                  >
                    <option value="">-- Match Target --</option>
                    {rightChoices.map((rc) => (
                      <option key={rc} value={rc}>
                        {rc}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        )}

        {currentQ.type === 'ordering' && currentQ.correctOrder && (
          <div className="space-y-2">
            {(orderAnswer[currentQ.id] || currentQ.correctOrder).map((item, idx) => (
              <div
                key={item}
                className="p-3 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)] flex items-center justify-between gap-3"
              >
                <span className="text-sm font-medium">
                  <span className="font-mono text-xs text-[var(--nm-text-muted)] me-2">{idx + 1}.</span>
                  {item}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveOrderItem(currentQ.id, idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded border border-[var(--nm-border)] disabled:opacity-40"
                    aria-label="Move Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveOrderItem(currentQ.id, idx, 1)}
                    disabled={idx === (orderAnswer[currentQ.id] || currentQ.correctOrder!).length - 1}
                    className="p-1.5 rounded border border-[var(--nm-border)] disabled:opacity-40"
                    aria-label="Move Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Hint Box (Blue Informational Feedback) */}
        {showHint[currentQ.id] && (
          <div className="p-3.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-400 flex items-start gap-2.5 text-xs">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">{t.quiz.hintBanner}</div>
              <p className="mt-0.5">{pickLang(currentQ.hint, language)}</p>
            </div>
          </div>
        )}

        {/* Dynamic Feedback Colors (Learning Mode immediate feedback) */}
        {mode === 'learning' && currentEval && (
          <div
            className={`p-4 rounded-lg border space-y-2 ${
              currentEval.status === 'correct'
                ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                : currentEval.status === 'partial'
                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                  : 'border-red-500/50 bg-red-500/10 text-red-400'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                {currentEval.status === 'correct' && <CheckCircle2 className="w-4 h-4" />}
                {currentEval.status === 'partial' && <AlertTriangle className="w-4 h-4" />}
                {currentEval.status === 'incorrect' && <XCircle className="w-4 h-4" />}
                <span>
                  {currentEval.status === 'correct'
                    ? t.quiz.correctBanner
                    : currentEval.status === 'partial'
                      ? t.quiz.partialBanner
                      : t.quiz.incorrectBanner}
                </span>
              </div>
              <span className="font-mono text-xs tabular-nums">
                +{currentEval.earned} / {currentEval.max} pts
              </span>
            </div>

            <p className="text-xs text-[var(--nm-text)]">{currentEval.detail}</p>
            <p className="text-xs text-[var(--nm-text-muted)]">
              {pickLang(currentQ.explanation, language)}
            </p>

            {currentEval.status !== 'correct' && (
              <button
                type="button"
                onClick={handleRetryCurrent}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-current text-xs font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.actions.retry}</span>
              </button>
            )}
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--nm-border)]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }))}
              className="px-3 py-2 rounded-lg border border-blue-500/40 text-blue-400 text-xs font-medium hover:bg-blue-500/10"
            >
              {t.actions.hint}
            </button>
            {mode === 'learning' && (
              <button
                type="button"
                onClick={handleCheckCurrent}
                className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold"
              >
                {t.actions.submit}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{t.actions.previous}</span>
            </button>

            {currentIdx < activeQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
              >
                <span>{t.actions.next}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalizeQuiz}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
              >
                Finish & Grade Assessment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
