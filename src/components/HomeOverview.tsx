import React from 'react';
import {
  Terminal,
  Calculator,
  Network,
  Sparkles,
  ArrowRight,
  CheckSquare,
  BarChart3,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AcademiesCatalog } from './AcademiesCatalog';

export const HomeOverview: React.FC = () => {
  const { t, setRoute, openCliLab } = useApp();

  return (
    <div className="space-y-10">
      {/* Hero Two-Column Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 nm-card flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-semibold text-[var(--nm-secondary)]">
              {t.tagline} · CCNA · CCNP · Cloud · Automation
            </div>

            <h1 className="nm-hero-title font-bold">{t.hero.title}</h1>

            <p className="text-sm sm:text-base text-[var(--nm-text-muted)] leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setRoute('academies')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg nm-btn-primary text-sm font-semibold whitespace-nowrap"
            >
              <span>{t.hero.exploreTracks}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>

            <button
              type="button"
              onClick={() => openCliLab('cli-router-basics')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)] text-sm font-semibold whitespace-nowrap"
            >
              <Terminal className="w-4 h-4 text-[var(--nm-secondary)]" />
              <span>{t.hero.launchLab}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[var(--nm-border)] bg-slate-950 min-h-[240px]">
          <img
            src="/src/assets/images/hero_network_academy_1796502472930.jpg"
            alt="Enterprise Network Operations Architecture"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 4-Column Full-Width Capability Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="nm-card space-y-1">
          <div className="text-sm font-bold">{t.hero.statAcademies}</div>
          <p className="text-xs text-[var(--nm-text-muted)]">
            Fundamentals, Subnetting, Switching, Routing, Security, Wireless, SD-WAN, Automation, Cloud & Certifications.
          </p>
        </div>
        <div className="nm-card space-y-1">
          <div className="text-sm font-bold">{t.hero.statCalculators}</div>
          <p className="text-xs text-[var(--nm-text-muted)]">
            IPv4, IPv6, FLSM, VLSM overlap validator, and live binary CIDR explorer.
          </p>
        </div>
        <div className="nm-card space-y-1">
          <div className="text-sm font-bold">{t.hero.statModes}</div>
          <p className="text-xs text-[var(--nm-text-muted)]">
            Learning, Exam & Timed Challenge modes with diagnostic feedback.
          </p>
        </div>
        <div className="nm-card space-y-1">
          <div className="text-sm font-bold">{t.hero.statLanguages}</div>
          <p className="text-xs text-[var(--nm-text-muted)]">
            Instant RTL/LTR translation preserving exact Cisco CLI and networking syntax.
          </p>
        </div>
      </section>

      {/* Interactive Engineering Tools Launchpad */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {(
          [
            {
              route: 'calculators' as const,
              icon: Calculator,
              title: t.nav.calculators,
              desc: 'IPv4, IPv6, FLSM, VLSM & CIDR',
            },
            {
              route: 'cli' as const,
              icon: Terminal,
              title: t.nav.cliTerminal,
              desc: 'Interactive IOS command lab',
            },
            {
              route: 'topology' as const,
              icon: Network,
              title: t.nav.topology,
              desc: '7 guided labs + live designer',
            },
            {
              route: 'quizzes' as const,
              icon: CheckSquare,
              title: t.nav.quizzes,
              desc: '13 technical question formats',
            },
            {
              route: 'tutor' as const,
              icon: Sparkles,
              title: t.nav.aiTutor,
              desc: 'Multilingual AI mentoring',
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => setRoute(item.route)}
              className="nm-card nm-card-interactive text-start space-y-2"
            >
              <Icon className="w-5 h-5 text-[var(--nm-accent)]" />
              <div className="text-sm font-bold">{item.title}</div>
              <p className="text-xs text-[var(--nm-text-muted)]">{item.desc}</p>
            </button>
          );
        })}
      </section>

      {/* Full 10 Academies Catalog */}
      <AcademiesCatalog />

      {/* Analytics Quick Banner */}
      <section className="nm-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-6 h-6 text-[var(--nm-secondary)] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold">{t.dashboard.title}</h3>
            <p className="text-xs text-[var(--nm-text-muted)]">{t.dashboard.subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setRoute('dashboard')}
          className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold shrink-0 self-start"
        >
          {t.nav.dashboard}
        </button>
      </section>
    </div>
  );
};
