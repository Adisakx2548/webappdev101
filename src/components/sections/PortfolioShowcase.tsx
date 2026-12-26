import { useState } from 'react';
import { Award, BadgeCheck, Boxes, Code2, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  AWARDS,
  CERTIFICATES,
  PROJECTS,
  TECH_STACK,
  UI_COPY,
  type CredentialItem,
  type PortfolioTab,
  type ProjectItem,
} from '../../data/portfolioData';
import { TechIcon } from '../ui/TechIcons';
import { CaseStudyModal } from '../ui/CaseStudyModal';
import { CertificateModal } from '../ui/CertificateModal';
import { ScrollReveal } from '../ui/ScrollReveal';

interface PortfolioShowcaseProps {
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
}

function Bottle2CashCardArt() {
  return (
    <svg
      viewBox="0 0 600 430"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="b2c-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#081426" />
          <stop offset="48%" stopColor="#0c2636" />
          <stop offset="100%" stopColor="#0e3a42" />
        </linearGradient>
        <linearGradient id="b2c-wave-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#165a62" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#091a2c" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="b2c-wave-b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#16706d" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#0d313d" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="b2c-kiosk-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#657b98" />
          <stop offset="100%" stopColor="#26344b" />
        </linearGradient>
        <linearGradient id="b2c-kiosk-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#415570" />
          <stop offset="100%" stopColor="#1c273b" />
        </linearGradient>
        <radialGradient id="b2c-ring-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#2dd4bf" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="b2c-bottle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="b2c-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081628" stopOpacity="0" />
          <stop offset="58%" stopColor="#081628" stopOpacity="0.35" />
          <stop offset="78%" stopColor="#061423" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#05131f" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Base gradient */}
      <rect width="600" height="430" fill="url(#b2c-bg)" />

      {/* Organic wavy shapes matching reference */}
      <path
        d="M360 -10 C420 55, 505 85, 610 15 L610 215 C515 245, 430 165, 360 115 C305 76, 305 15, 360 -10 Z"
        fill="url(#b2c-wave-a)"
      />
      <path
        d="M-20 140 C95 85, 195 160, 295 130 C410 95, 505 170, 620 135 L620 430 L-20 430 Z"
        fill="url(#b2c-wave-b)"
      />
      <path
        d="M-20 220 C120 185, 220 235, 360 205 C460 185, 535 165, 620 188 L620 430 L-20 430 Z"
        fill="#082431"
        opacity="0.72"
      />

      {/* Smart Recycling Kiosk */}
      <g transform="translate(245, 54)">
        {/* Ground glow shadow */}
        <ellipse cx="75" cy="182" rx="82" ry="13" fill="#020814" opacity="0.48" />

        {/* Subtle ring aura */}
        <circle cx="94" cy="68" r="56" fill="url(#b2c-ring-glow)" className="animate-pulse" />

        {/* Left perspective face */}
        <path
          d="M8 22 Q8 10 20 8 L58 2 L58 176 L20 176 Q8 176 8 164 Z"
          fill="url(#b2c-kiosk-side)"
        />

        {/* Front face */}
        <path
          d="M54 2 L126 10 Q138 12 138 24 L138 166 Q138 176 126 176 L54 176 Z"
          fill="url(#b2c-kiosk-front)"
        />

        {/* Top bevel highlight */}
        <path
          d="M12 14 Q12 6 24 5 L124 10 Q134 11 134 18 L56 14 Z"
          fill="#8fa4c2"
          opacity="0.45"
        />

        {/* Glowing cyan scanner ring */}
        <circle cx="97" cy="66" r="30" fill="#a5f3fc" />
        <circle cx="97" cy="66" r="24" fill="#5eead4" opacity="0.55" />
        <circle cx="97" cy="66" r="19" fill="#0d1b2a" />

        {/* Subtle bottom coin/receipt slot */}
        <rect x="78" y="118" width="38" height="6.5" rx="3.25" fill="#0d1b2a" opacity="0.88" />

        {/* Crisp white recycling triangle icon on left side panel */}
        <g transform="translate(17, 74) scale(0.95)" fill="none" stroke="#dce7f5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 7 L24 21" />
          <path d="M23 25 L9 25" />
          <path d="M6 21 L14 7" />
          <path d="M20 20 L25 21.5 L25.5 16" fill="none" />
          <path d="M13 21 L8.5 25 L12.5 29" fill="none" />
          <path d="M10.5 11 L15 7 L19 10.5" fill="none" />
        </g>

        {/* Three cute white accent burst lines top-right */}
        <g
          className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
          stroke="#d9f9f5"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <line x1="158" y1="22" x2="173" y2="9" />
          <line x1="164" y1="36" x2="188" y2="33" />
          <line x1="162" y1="50" x2="179" y2="59" />
        </g>
      </g>

      {/* Translucent blue plastic bottle floating on the left */}
      <g transform="translate(148, 128) rotate(-14)">
        <g className="animate-float-gentle">
        {/* Cap */}
        <rect x="19" y="0" width="22" height="9" rx="3" fill="#60a5fa" />
        <rect x="17" y="8" width="26" height="4" rx="2" fill="#93c5fd" />
        {/* Neck & shoulder */}
        <path
          d="M19 12 L41 12 C41 20, 56 26, 56 38 L56 106 C56 116, 48 122, 30 122 C12 122, 4 116, 4 106 L4 38 C4 26, 19 20, 19 12 Z"
          fill="url(#b2c-bottle)"
          stroke="#bae6fd"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {/* Bottle rib bands */}
        <path d="M6 52 Q30 58 54 52" fill="none" stroke="#dbeafe" strokeWidth="2.5" strokeOpacity="0.45" />
        <path d="M6 68 Q30 74 54 68" fill="none" stroke="#dbeafe" strokeWidth="2.5" strokeOpacity="0.38" />
        <path d="M6 88 Q30 94 54 88" fill="none" stroke="#dbeafe" strokeWidth="2.5" strokeOpacity="0.32" />
        {/* Glass reflection streak */}
        <path d="M15 38 C12 58, 12 84, 16 106" fill="none" stroke="#e0f2fe" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.45" />
        </g>
      </g>

      {/* Soft dark gradient fade under lower text region */}
      <rect width="600" height="430" fill="url(#b2c-fade)" />
    </svg>
  );
}

function GoodNightCardArt() {
  return (
    <svg
      viewBox="0 0 600 430"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gn-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0e1129" />
          <stop offset="55%" stopColor="#1b1c48" />
          <stop offset="100%" stopColor="#262463" />
        </linearGradient>
        <linearGradient id="gn-wave-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4338ca" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="gn-wave-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#46459a" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#2b2b6b" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3730a3" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id="gn-moon" x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#eef2ff" />
          <stop offset="52%" stopColor="#c7d2fe" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <radialGradient id="gn-moon-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#c7d2fe" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#6366f1" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gn-bed-blanket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>
        <linearGradient id="gn-bed-frame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id="gn-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f112a" stopOpacity="0" />
          <stop offset="58%" stopColor="#0f112a" stopOpacity="0.38" />
          <stop offset="78%" stopColor="#0c0e26" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#0a0c21" stopOpacity="0.97" />
        </linearGradient>
      </defs>

      {/* Base gradient */}
      <rect width="600" height="430" fill="url(#gn-bg)" />

      {/* Organic smooth curved cosmic backdrops (zero hard vertical seam) */}
      <path
        d="M180 -30 C300 -10, 405 90, 515 70 C565 62, 598 40, 630 22 L630 215 C540 240, 445 190, 355 150 C255 106, 195 35, 180 -30 Z"
        fill="url(#gn-wave-a)"
      />
      <path
        d="M-20 155 C90 120, 210 190, 325 165 C430 142, 510 195, 620 165 L620 430 L-20 430 Z"
        fill="url(#gn-wave-b)"
      />
      <path
        d="M-20 218 C115 170, 250 228, 395 205 C485 190, 550 192, 620 210 L620 430 L-20 430 Z"
        fill="#14163b"
        opacity="0.72"
      />

      {/* Glowing Crescent Moon */}
      <g className="animate-float-gentle">
        <circle cx="242" cy="134" r="98" fill="url(#gn-moon-glow)" />
        <path
          d="M276 58 A76 76 0 1 0 315 170 A60 60 0 1 1 276 58 Z"
          fill="url(#gn-moon)"
        />
      </g>

      {/* Twinkling 4-point stars */}
      <g fill="#c7d2fe">
        <path
          className="animate-star-twinkle"
          d="M148 92 Q151 103 162 106 Q151 109 148 120 Q145 109 134 106 Q145 103 148 92 Z"
        />
        <path
          className="animate-star-twinkle-delay"
          d="M342 82 Q345 94 357 97 Q345 100 342 112 Q339 100 327 97 Q339 94 342 82 Z"
        />
        <path
          className="animate-star-twinkle"
          d="M388 74 Q390 80 396 82 Q390 84 388 90 Q386 84 380 82 Q386 80 388 74 Z"
          opacity="0.78"
        />
      </g>

      {/* Minimalist Cozy Bed Silhouette */}
      <g transform="translate(320, 114)">
        {/* Bed headboard left & right posts */}
        <rect x="66" y="16" width="13" height="106" rx="6.5" fill="url(#gn-bed-frame)" opacity="0.75" />
        <rect x="174" y="0" width="14" height="122" rx="7" fill="url(#gn-bed-frame)" />
        {/* Headboard panel */}
        <rect x="74" y="24" width="106" height="58" rx="10" fill="#2e2b6b" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.45" />
        {/* Soft pillow */}
        <rect x="92" y="42" width="70" height="32" rx="14" fill="#9ea8f4" opacity="0.92" />
        <rect x="96" y="54" width="62" height="18" rx="9" fill="#6d72c9" opacity="0.42" />
        {/* Rounded cozy duvet / blanket mound */}
        <path
          d="M6 122 C8 82, 46 66, 98 66 C148 66, 178 82, 182 122 Z"
          fill="url(#gn-bed-blanket)"
        />
        {/* Soft highlight curve along blanket */}
        <path
          d="M28 96 C54 74, 118 70, 158 88"
          fill="none"
          stroke="#e0e7ff"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.38"
        />
      </g>

      {/* Soft dark gradient fade under lower text region */}
      <rect width="600" height="430" fill="url(#gn-fade)" />
    </svg>
  );
}

export function PortfolioShowcase({ activeTab, onTabChange }: PortfolioShowcaseProps) {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [isFading, setIsFading] = useState(false);

  const handleTabClick = (next: PortfolioTab) => {
    if (next === activeTab) return;
    setIsFading(true);
    window.setTimeout(() => {
      onTabChange(next);
      setIsFading(false);
    }, 150);
  };

  const tabs: Array<{ key: PortfolioTab; icon: typeof Code2; label: string }> = [
    { key: 'projects', icon: Code2, label: t(UI_COPY.portfolio.tabs.projects) },
    { key: 'certificates', icon: BadgeCheck, label: t(UI_COPY.portfolio.tabs.certificates) },
    { key: 'awards', icon: Award, label: t(UI_COPY.portfolio.tabs.awards) },
    { key: 'tech', icon: Boxes, label: t(UI_COPY.portfolio.tabs.tech) },
  ];

  return (
    <section id="portfolio" className="relative z-10 px-4 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal direction="up">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t(UI_COPY.portfolio.heading)}
          </h2>
        </ScrollReveal>

        {/* Full-width 4-Tab Segmented Bar with sliding spring highlight */}
        <ScrollReveal direction="up" delay={100}>
          <div
            className="relative mt-8 grid grid-cols-2 gap-1.5 rounded-2xl border border-blue-400/15 bg-[#050d22]/85 p-1.5 backdrop-blur-xl sm:grid-cols-4 sm:gap-0"
            role="tablist"
            aria-label="Portfolio sections"
          >
            {/* Sliding active blue pill (desktop 4-col bar) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute bottom-1.5 left-1.5 top-1.5 w-[calc((100%-0.75rem)/4)] rounded-xl border border-blue-400/35 bg-gradient-to-b from-[#0e2a70] to-[#0a1c4d] shadow-[0_8px_28px_-6px_rgba(37,99,235,0.72)]"
              style={{
                transform: `translateX(${Math.max(0, tabs.findIndex((t) => t.key === activeTab)) * 100}%)`,
                transition: 'transform 460ms cubic-bezier(0.34, 1.45, 0.64, 1)',
              }}
            />

            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(tab.key)}
                  className={`relative z-10 flex flex-col items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-200 active:scale-95 active:opacity-75 sm:gap-1.5 sm:px-4 sm:py-3.5 sm:text-sm ${
                    isActive
                      ? 'border border-blue-400/35 bg-gradient-to-b from-[#0e2a70] to-[#0a1c4d] text-white sm:border-transparent sm:bg-none sm:shadow-none'
                      : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100'
                  }`}
                >
                  <Icon
                    key={isActive ? `${tab.key}-active` : tab.key}
                    className={`h-4 w-4 ${isActive ? 'animate-icon-pop text-blue-300' : 'text-slate-400'}`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Tab Content with subtle fade-out / fade-in transition */}
        <div
          className={`mt-8 transition-all duration-200 ${
            isFading ? 'translate-y-1.5 opacity-0' : 'translate-y-0 opacity-100'
          }`}
          key={activeTab}
        >
          {activeTab === 'projects' && (
            <div className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((project, idx) => {
                const isEmerald = project.theme === 'emerald';
                const shortTitle = project.id === 'bottle2cash' ? 'Bottle2cash' : 'GoodNight';

                return (
                  <article
                    key={project.id}
                    style={{ animationDelay: `${idx * 120}ms` }}
                    onClick={() => setSelectedProject(project)}
                    className={`spotlight-surface tilt-surface portfolio-shine animate-card-in group relative flex h-full min-h-[395px] cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] border p-5 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.85)] transition active:scale-[0.985] sm:min-h-[430px] sm:p-6 lg:min-h-[450px] lg:p-7 ${
                      isEmerald
                        ? 'border-teal-400/25 hover:border-teal-300/55 hover:shadow-[0_26px_60px_-20px_rgba(20,184,166,0.38)]'
                        : 'border-indigo-400/25 hover:border-indigo-300/55 hover:shadow-[0_26px_60px_-20px_rgba(99,102,241,0.42)]'
                    }`}
                  >
                    {/* Pure full-card cohesive illustration background — no top-left badge */}
                    {isEmerald ? <Bottle2CashCardArt /> : <GoodNightCardArt />}

                    {/* Bottom content anchored identically across both cards */}
                    <div className="relative z-10 mt-36 flex flex-col sm:mt-48 lg:mt-52">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-3xl">
                        {shortTitle}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-200/95">
                        {t(project.title)}
                      </p>

                      <div className="my-3.5 h-px w-full bg-white/15" />

                      <p className="min-h-[2.75rem] text-xs leading-relaxed text-slate-300/95 sm:text-sm">
                        {t(project.subtitle)}
                      </p>

                      {/* Clean single-block tech tags row */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/18 bg-white/[0.07] px-2.5 py-1 font-mono text-[10px] font-medium text-slate-100 backdrop-blur-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Sleek aligned full-width details CTA button */}
                      <div
                        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold backdrop-blur-md transition duration-200 sm:text-sm ${
                          isEmerald
                            ? 'border-teal-300/30 bg-teal-400/10 text-teal-100 group-hover:border-teal-300/60 group-hover:bg-teal-400/20 group-hover:text-white'
                            : 'border-indigo-300/30 bg-indigo-400/10 text-indigo-100 group-hover:border-indigo-300/60 group-hover:bg-indigo-400/20 group-hover:text-white'
                        }`}
                      >
                        <span>{t(UI_COPY.portfolio.viewDetails)}</span>
                        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="grid gap-6 md:grid-cols-2">
              {CERTIFICATES.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  style={{ animationDelay: `${idx * 110}ms` }}
                  onClick={() => setSelectedCredential(cert)}
                  className="cosmic-card spotlight-surface tilt-surface portfolio-shine animate-card-in group flex flex-col overflow-hidden rounded-2xl p-4 text-left transition active:scale-[0.985]"
                >
                  {cert.imageUrl && (
                    <div className="overflow-hidden rounded-xl bg-white p-1.5 shadow-lg">
                      <img
                        src={cert.imageUrl}
                        alt={t(cert.title)}
                        className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-start justify-between gap-3 px-1">
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-white transition group-hover:text-blue-300 sm:text-lg">
                        {t(cert.title)}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {cert.issuer} · {t(cert.issueDate)}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-400/25 bg-blue-950/60 px-2.5 py-1 text-[11px] font-semibold text-blue-200 transition group-hover:border-blue-300/60 group-hover:text-white">
                      <span>{t(UI_COPY.portfolio.viewDetails)}</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'awards' && AWARDS.length === 0 && (
            <div className="cosmic-card mx-auto flex max-w-2xl flex-col items-center rounded-2xl px-6 py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-950/40 text-amber-300">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {t(UI_COPY.portfolio.emptyAwards.title)}
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-400">
                {t(UI_COPY.portfolio.emptyAwards.desc)}
              </p>
            </div>
          )}

          {activeTab === 'tech' && (
            <div className="grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-5">
              {TECH_STACK.map((tech, idx) => (
                <div
                  key={tech.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="cosmic-card spotlight-surface tilt-surface portfolio-shine animate-card-in group flex aspect-square cursor-default flex-col items-center justify-center gap-2 rounded-2xl p-3 text-center transition active:scale-95 sm:gap-3 sm:p-4"
                >
                  <div className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-115">
                    <TechIcon id={tech.id} className="h-10 w-10 sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
                  </div>
                  <div>
                    <div className="font-display text-[11px] font-bold tracking-wide text-slate-100 sm:text-sm">
                      {tech.name}
                    </div>
                    <div className="mt-0.5 hidden text-[10px] text-slate-400 sm:block">
                      {tech.category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </section>
  );
}
