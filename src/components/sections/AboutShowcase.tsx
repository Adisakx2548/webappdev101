import { Code2, FileText } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, UI_COPY } from '../../data/portfolioData';
import { ScrollReveal } from '../ui/ScrollReveal';

interface AboutShowcaseProps {
  onOpenResume: () => void;
  onJumpToProjects: () => void;
}

export function AboutShowcase({ onOpenResume, onJumpToProjects }: AboutShowcaseProps) {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative z-10 px-4 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal direction="up">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t(UI_COPY.about.heading)}
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid items-center gap-8 sm:mt-10 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-8">
          {/* Left Column */}
          <ScrollReveal
            direction="left"
            delay={100}
            className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left"
          >
            <p className="font-display text-3xl font-extrabold leading-tight text-[#3b82f6] sm:text-5xl">
              {t(UI_COPY.about.greeting)}
            </p>
            <h3 className="mt-1 font-display text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl">
              <span className="block">{PROFILE.fullNameLines[0]}</span>
              <span className="block">{PROFILE.fullNameLines[1]}</span>
            </h3>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300/80 sm:text-xs sm:tracking-[0.16em]">
              {PROFILE.labTag}
            </p>

            <button
              type="button"
              onClick={onOpenResume}
              className="btn-electric mt-6 inline-flex w-full max-w-[220px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white active:opacity-80 sm:mt-7 sm:w-auto sm:max-w-none"
            >
              <FileText className="h-4 w-4" />
              <span>{t(UI_COPY.about.viewResume)}</span>
            </button>
          </ScrollReveal>

          {/* Center Column — Clean cartoon avatar only */}
          <ScrollReveal direction="zoom" delay={140} className="relative order-1 flex justify-center lg:order-2">
            {/* Soft pulsing cosmic blue rim backlight behind the portrait */}
            <div
              className="animate-aura pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[240px] rounded-full blur-[65px] sm:h-[360px] sm:w-[320px] lg:h-[410px] lg:w-[360px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(37, 99, 235, 0.78) 0%, rgba(14, 165, 233, 0.28) 55%, rgba(2, 6, 23, 0) 78%)',
              }}
              aria-hidden="true"
            />
            <div className="animate-float relative w-full max-w-[235px] sm:max-w-[310px] lg:max-w-[375px]">
              <img
                src="/profile-avatar.png"
                alt={`${PROFILE.fullName} — ${PROFILE.labTag}`}
                className="portrait-fade relative z-10 mx-auto h-auto w-full select-none object-contain drop-shadow-[0_18px_38px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>

          {/* Right Column */}
          <ScrollReveal
            direction="right"
            delay={180}
            className="order-3 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <p className="max-w-sm text-sm leading-relaxed text-slate-300 sm:text-base">
              {t(PROFILE.aboutBio)}
            </p>

            <button
              type="button"
              onClick={onJumpToProjects}
              className="mt-6 inline-flex w-full max-w-[220px] items-center justify-center gap-2 rounded-xl border border-slate-500/35 bg-slate-900/65 px-5 py-2.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-blue-400/60 hover:bg-blue-950/50 hover:text-white active:scale-95 active:opacity-80 sm:w-auto sm:max-w-none"
            >
              <Code2 className="h-4 w-4 text-blue-400" />
              <span>{t(UI_COPY.about.viewProjects)}</span>
            </button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
