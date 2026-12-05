import React, { useState } from 'react';
import { X, LogIn, Mail, Lock, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { registerWithEmail, signInWithEmail, signInWithGoogle } from '../lib/firebase';

export const AuthModal: React.FC = () => {
  const { showAuthModal, setShowAuthModal, t } = useApp();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!showAuthModal) return null;

  const handleGoogle = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      await signInWithGoogle();
      setShowAuthModal(false);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      if (tab === 'login') {
        await signInWithEmail(email.trim(), password);
      } else {
        await registerWithEmail(email.trim(), password, name.trim() || 'Student');
      }
      setShowAuthModal(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('operation-not-allowed')) {
        setErrorMsg(
          'Email/Password sign-in is not yet enabled in Firebase Console > Authentication > Sign-in method. Please use Google Sign-In or enable Email/Password in your Firebase Console.'
        );
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.auth.title}
    >
      <div className="nm-card w-full max-w-md space-y-5">
        <div className="flex items-center justify-between border-b border-[var(--nm-border)] pb-3">
          <h2 className="text-lg font-bold">{t.auth.title}</h2>
          <button
            type="button"
            onClick={() => setShowAuthModal(false)}
            className="p-2 rounded-lg hover:bg-[var(--nm-surface-subtle)]"
            aria-label={t.actions.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-lg nm-btn-primary font-medium text-sm flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <LogIn className="w-4 h-4" />
          <span>{t.auth.googleBtn}</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-[var(--nm-text-muted)]">
          <div className="h-px flex-1 bg-[var(--nm-border)]" />
          <span>{t.auth.orEmail}</span>
          <div className="h-px flex-1 bg-[var(--nm-border)]" />
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[var(--nm-surface-subtle)]">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`py-1.5 text-xs font-medium rounded-md ${
              tab === 'login' ? 'bg-[var(--nm-surface)] shadow-xs' : 'text-[var(--nm-text-muted)]'
            }`}
          >
            {t.auth.loginTab}
          </button>
          <button
            type="button"
            onClick={() => setTab('register')}
            className={`py-1.5 text-xs font-medium rounded-md ${
              tab === 'register' ? 'bg-[var(--nm-surface)] shadow-xs' : 'text-[var(--nm-text-muted)]'
            }`}
          >
            {t.auth.registerTab}
          </button>
        </div>

        <form onSubmit={handleEmailSubmit} className="space-y-3">
          {tab === 'register' && (
            <div>
              <label className="text-xs font-medium block mb-1">{t.auth.nameLabel}</label>
              <div className="relative">
                <User className="w-4 h-4 absolute top-2.5 start-3 text-[var(--nm-text-muted)]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full ps-9 pe-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-medium block mb-1">{t.auth.emailLabel}</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute top-2.5 start-3 text-[var(--nm-text-muted)]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full ps-9 pe-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium block mb-1">{t.auth.passwordLabel}</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute top-2.5 start-3 text-[var(--nm-text-muted)]" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full ps-9 pe-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg border border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)] text-sm font-medium disabled:opacity-50"
          >
            {tab === 'login' ? t.auth.loginTab : t.auth.registerTab}
          </button>
        </form>

        <p className="text-xs text-[var(--nm-text-muted)]">{t.auth.verifyNotice}</p>
      </div>
    </div>
  );
};
