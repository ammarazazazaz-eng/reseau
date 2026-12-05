import React, { useState, useEffect } from 'react';
import { Send, Sparkles, RotateCcw, Copy, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLessonById } from '../data/lessons';
import { pickLang } from '../lib/i18n';
import type { SkillLevel } from '../types';

type TutorMode = 'chat' | 'explain' | 'subnetting' | 'vlsm' | 'cli_review' | 'quiz_gen' | 'roadmap';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export const AiTutorPanel: React.FC = () => {
  const {
    language,
    t,
    skillLevel,
    setSkillLevel,
    activeLessonId,
    aiContextPrompt,
    clearAiContextPrompt,
  } = useApp();

  const [mode, setMode] = useState<TutorMode>('chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (aiContextPrompt) {
      setInput(aiContextPrompt);
      clearAiContextPrompt();
    }
  }, [aiContextPrompt, clearAiContextPrompt]);

  const sendMessage = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || loading) return;

    setErrorMsg('');
    const userMsg: ChatMessage = { id: `u_${Date.now()}`, role: 'user', text: clean };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    const activeLesson = getLessonById(activeLessonId);

    try {
      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: clean,
          language,
          skillLevel,
          mode,
          context: {
            lessonTitle: activeLesson ? pickLang(activeLesson.title, language) : undefined,
            academyTitle: activeLesson?.academyId,
          },
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || `Request failed with status ${resp.status}`);
      }

      setMessages((prev) => [
        ...prev,
        { id: `m_${Date.now()}`, role: 'model', text: data.reply },
      ]);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach AI Tutor.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const modes: Array<{ id: TutorMode; label: string }> = [
    { id: 'chat', label: t.tutor.modeChat },
    { id: 'explain', label: t.tutor.modeExplain },
    { id: 'subnetting', label: t.tutor.modeSubnet },
    { id: 'vlsm', label: t.tutor.modeVlsm },
    { id: 'cli_review', label: t.tutor.modeCli },
    { id: 'quiz_gen', label: t.tutor.modeQuiz },
    { id: 'roadmap', label: t.tutor.modeRoadmap },
  ];

  return (
    <div className="space-y-5">
      <div className="nm-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="nm-section-title font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--nm-accent)]" />
              <span>{t.tutor.title}</span>
            </h2>
            <p className="text-xs text-[var(--nm-text-muted)]">{t.tutor.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="tutor-level" className="text-xs text-[var(--nm-text-muted)]">
              {t.tutor.skillAdaptive}:
            </label>
            <select
              id="tutor-level"
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
              className="px-2.5 py-1.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-medium"
            >
              <option value="beginner">{t.academies.beginner}</option>
              <option value="intermediate">{t.academies.intermediate}</option>
              <option value="advanced">{t.academies.advanced}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                mode === m.id
                  ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white'
                  : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Transcript & Quick Prompts */}
      <div className="nm-card space-y-4">
        {messages.length === 0 ? (
          <div className="space-y-3 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {t.tutor.quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void sendMessage(qp)}
                  className="p-3 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)] hover:border-[var(--nm-accent)] text-start text-xs leading-relaxed transition-colors"
                >
                  {qp}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 max-h-[28rem] overflow-y-auto pe-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-3.5 rounded-lg border text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'border-[var(--nm-accent)]/40 bg-[var(--nm-accent)]/10 ms-6'
                    : 'border-[var(--nm-border)] bg-[var(--nm-surface-subtle)] me-6'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5 text-[11px] font-semibold text-[var(--nm-text-muted)]">
                  <span>{m.role === 'user' ? 'Student' : 'NETMASTER AI Tutor'}</span>
                  {m.role === 'model' && (
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(m.text);
                        setCopiedId(m.id);
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                      className="inline-flex items-center gap-1 hover:text-[var(--nm-text)]"
                    >
                      {copiedId === m.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>{t.actions.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{t.actions.copy}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                <div className="whitespace-pre-wrap">{m.text}</div>
              </div>
            ))}
          </div>
        )}

        {loading && (
          <div className="p-3 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)] text-xs text-[var(--nm-text-muted)]">
            {t.tutor.thinking}
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </span>
            {messages.length > 0 && messages[messages.length - 1].role === 'user' && (
              <button
                type="button"
                onClick={() => void sendMessage(messages[messages.length - 1].text)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-red-400 text-xs font-medium shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.actions.retry}</span>
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-2 pt-2 border-t border-[var(--nm-border)]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.tutor.inputPlaceholder}
            className="flex-1 px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm min-w-0"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg nm-btn-primary text-xs font-semibold disabled:opacity-50 shrink-0"
          >
            <Send className="w-4 h-4" />
            <span>{t.actions.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
