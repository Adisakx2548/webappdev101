import { ArrowUpRight, BadgeCheck, Code2, Rocket, SearchCode, Trophy, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  AWARDS,
  CERTIFICATES,
  EDUCATION_LIST,
  PROJECTS,
  STRENGTH_LIST,
  UI_COPY,
  type PortfolioTab,
} from '../../data/portfolioData';
import { CountUpNumber, ScrollReveal } from '../ui/ScrollReveal';

interface EducationExperienceProps {
  onSelectPortfolioTab: (tab: PortfolioTab) => void;
}

export function EducationExperience({ onSelectPortfolioTab }: EducationExperienceProps) {
  const { t } = useLanguage();

  const stats: Array<{
    key: PortfolioTab;
    count: number;
    label: string;
    desc: string;
    icon: typeof Code2;
  }> = [
    {
      key: 'projects',
      count: PROJECTS.length,
      label: UI_COPY.about.stats.projects.label,
      desc: t(UI_COPY.about.stats.projects.desc),
      icon: Code2,
    },
    {
      key: 'certificates',
      count: CERTIFICATES.length,
      label: UI_COPY.about.stats.certificates.label,
      desc: t(UI_COPY.about.stats.certificates.desc),
      icon: BadgeCheck,
    },
    {
      key: 'awards',
      count: AWARDS.length,
      label: UI_COPY.about.stats.awards.label,
      desc: t(UI_COPY.about.stats.awards.desc),
      icon: Trophy,
    },
  ];

  return (
    <section className="relative z-10 px-4 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Two-column Education & Strengths */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Education Column */}
          <ScrollReveal direction="left">
            <h3 className="mb-5 font-display text-2xl font-bold text-white">
              {t(UI_COPY.about.educationTitle)}
            </h3>
            <div className="space-y-4">
              {EDUCATION_LIST.map((edu) => (
                <article key={edu.id} className="cosmic-card spotlight-surface rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    {edu.logoUrl ? (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-lg ring-2 ring-purple-400/35">
                        <img
                          src={edu.logoUrl}
                          alt={`${edu.institution} logo`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-lg ring-2 ring-white/15"
                        style={{ background: edu.badgeGradient }}
                      >
                        {edu.badgeText}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-lg font-bold text-white">
                        {edu.institution}
                      </h4>
                      <p className="text-xs text-slate-400">{edu.institutionTh}</p>
                      <p className="mt-1 text-sm font-semibold text-blue-300">
                        {t(edu.program)}
                      </p>
                      <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-950/60 px-3 py-1 font-mono text-xs font-bold text-blue-200">
                        <span>GPAX {edu.gpax}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {t(UI_COPY.about.courseworkLabel)}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>

          {/* Strengths Column (matches Experience card list aesthetic) */}
          <ScrollReveal direction="right" delay={120}>
            <h3 className="mb-5 font-display text-2xl font-bold text-white">
              {t(UI_COPY.about.strengthsTitle)}
            </h3>
            <div className="space-y-4 lg:cosmic-scroll lg:max-h-[304px] lg:overflow-y-auto lg:pr-2.5">
              {STRENGTH_LIST.map((item) => {
                const StrengthIcon =
                  item.iconKey === 'rocket'
                    ? Rocket
                    : item.iconKey === 'searchCode'
                    ? SearchCode
                    : Users;
                return (
                  <article
                    key={item.id}
                    className="cosmic-card spotlight-surface group flex items-start gap-4 rounded-2xl p-5 hover:-translate-y-0.5"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${item.accentClass}`}
                    >
                      <StrengthIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-base font-bold text-white sm:text-lg">
                        {t(item.title)}
                      </h4>
                      <p className="text-xs font-medium text-blue-300">{t(item.role)}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {t(item.summary)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* 3 Diagonal-Streak Clickable Metric Cards matching reference video: PROJECTS | CERTIFICATES | AWARDS */}
        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.key} direction="up" delay={idx * 120}>
                <button
                  type="button"
                  onClick={() => onSelectPortfolioTab(item.key)}
                  className="stat-card spotlight-surface tilt-surface group flex h-full w-full flex-col justify-between rounded-2xl p-4 text-left sm:p-5 lg:p-6"
                >
                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-950/60 text-blue-300 transition group-hover:border-blue-300/50 group-hover:text-white lg:h-12 lg:w-12">
                      <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
                    </div>
                    <span className="font-display text-4xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                      <CountUpNumber target={item.count} />
                    </span>
                  </div>

                  <div className="relative z-10 mt-5 flex items-end justify-between gap-2 lg:mt-6">
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-bold tracking-[0.12em] text-slate-100 lg:text-xs lg:tracking-[0.14em]">
                        {item.label}
                      </div>
                      <p className="mt-1 text-xs text-slate-300/85">{item.desc}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
