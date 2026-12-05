import React from 'react';
import { X, Sun, Moon, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DensityMode, FontScaleMode, ThemeConfig } from '../types';

const ACCENT_SWATCHES = ['#2563eb', '#0891b2', '#6d28d9', '#059669', '#d97706', '#dc2626'];
const PRIMARY_SWATCHES = ['#0f4c81', '#1e293b', '#1d4ed8', '#0e7490', '#4c1d95', '#065f46'];

export const ThemeCustomizerModal: React.FC = () => {
  const { showThemeModal, setShowThemeModal, theme, setTheme, resetTheme, t } = useApp();

  if (!showThemeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.theme.title}
    >
      <div className="nm-card w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--nm-border)] pb-3">
          <h2 className="text-lg font-bold">{t.theme.title}</h2>
          <button
            type="button"
            onClick={() => setShowThemeModal(false)}
            className="p-2 rounded-lg hover:bg-[var(--nm-surface-subtle)]"
            aria-label={t.actions.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Light / Dark Mode */}
        <div className="space-y-2">
          <label className="text-sm font-medium block">{t.theme.mode}</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTheme((prev) => ({ ...prev, mode: 'light' }))}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                theme.mode === 'light'
                  ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white'
                  : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>{t.theme.light}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme((prev) => ({ ...prev, mode: 'dark' }))}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                theme.mode === 'dark'
                  ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white'
                  : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>{t.theme.dark}</span>
            </button>
          </div>
        </div>

        {/* Color Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium block text-[var(--nm-text-muted)]">
              {t.theme.primaryColor}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PRIMARY_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setTheme((p) => ({ ...p, primaryColor: hex }))}
                  className={`w-7 h-7 rounded-md border-2 ${
                    theme.primaryColor === hex ? 'border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: hex }}
                  aria-label={`Primary ${hex}`}
                />
              ))}
              <input
                type="color"
                value={theme.primaryColor}
                onChange={(e) => setTheme((p) => ({ ...p, primaryColor: e.target.value }))}
                className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                aria-label="Custom Primary Color"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium block text-[var(--nm-text-muted)]">
              {t.theme.secondaryColor}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ACCENT_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setTheme((p) => ({ ...p, secondaryColor: hex }))}
                  className={`w-7 h-7 rounded-md border-2 ${
                    theme.secondaryColor === hex ? 'border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: hex }}
                  aria-label={`Secondary ${hex}`}
                />
              ))}
              <input
                type="color"
                value={theme.secondaryColor}
                onChange={(e) => setTheme((p) => ({ ...p, secondaryColor: e.target.value }))}
                className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                aria-label="Custom Secondary Color"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium block text-[var(--nm-text-muted)]">
              {t.theme.accentColor}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ACCENT_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setTheme((p) => ({ ...p, accentColor: hex }))}
                  className={`w-7 h-7 rounded-md border-2 ${
                    theme.accentColor === hex ? 'border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: hex }}
                  aria-label={`Accent ${hex}`}
                />
              ))}
              <input
                type="color"
                value={theme.accentColor}
                onChange={(e) => setTheme((p) => ({ ...p, accentColor: e.target.value }))}
                className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                aria-label="Custom Accent Color"
              />
            </div>
          </div>
        </div>

        {/* Background Preset */}
        <div className="space-y-2">
          <label className="text-sm font-medium block">{t.theme.backgroundPreset}</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(['default', 'slate', 'midnight', 'arctic'] as ThemeConfig['backgroundPreset'][]).map(
              (preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTheme((p) => ({ ...p, backgroundPreset: preset }))}
                  className={`py-2 px-3 rounded-lg border text-xs font-medium capitalize ${
                    theme.backgroundPreset === preset
                      ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)]/15 text-[var(--nm-accent)]'
                      : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
                  }`}
                >
                  {preset}
                </button>
              )
            )}
          </div>
        </div>

        {/* Density & Font Size */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium block">{t.theme.density}</label>
            <div className="flex gap-1.5">
              {(['compact', 'comfortable', 'spacious'] as DensityMode[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setTheme((p) => ({ ...p, density: d }))}
                  className={`flex-1 py-2 px-2 rounded-lg border text-xs font-medium capitalize ${
                    theme.density === d
                      ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white'
                      : 'border-[var(--nm-border)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium block">{t.theme.fontSize}</label>
            <div className="flex gap-1.5">
              {(['sm', 'md', 'lg'] as FontScaleMode[]).map((fs) => (
                <button
                  key={fs}
                  type="button"
                  onClick={() => setTheme((p) => ({ ...p, fontScale: fs }))}
                  className={`flex-1 py-2 px-2 rounded-lg border text-xs font-medium uppercase ${
                    theme.fontScale === fs
                      ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white'
                      : 'border-[var(--nm-border)]'
                  }`}
                >
                  {fs}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[var(--nm-border)]">
          <button
            type="button"
            onClick={resetTheme}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.actions.reset}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowThemeModal(false)}
            className="px-4 py-2 rounded-lg nm-btn-primary text-sm font-medium"
          >
            {t.actions.save}
          </button>
        </div>
      </div>
    </div>
  );
};
