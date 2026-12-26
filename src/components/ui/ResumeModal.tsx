import { useCallback, useEffect, useState } from 'react';
import { BadgeCheck, Code2, ExternalLink, GraduationCap, Printer, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  CERTIFICATES,
  EDUCATION_LIST,
  PROFILE,
  PROJECTS,
  STRENGTH_LIST,
  TECH_STACK,
  UI_COPY,
} from '../../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { t } = useLanguage();
  const [closing, setClosing] = useState(false);

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 210);
  }, [closing, onClose]);

  useEffect(() => {
    if (open) setClosing(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, requestClose]);

  if (!open) return null;

  return (
    <div
      className={`${
        closing ? 'animate-backdrop-out' : 'animate-backdrop-in'
      } fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-4`}
      role="dialog"
      aria-modal="true"
      aria-label={t(UI_COPY.resume.title)}
      onClick={requestClose}
    >
      <div
        className={`${
          closing ? 'animate-modal-out' : 'animate-modal-in'
        } cosmic-scroll max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-blue-400/25 bg-[#071026]/95 p-5 shadow-2xl sm:p-8`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-400">
              {t(PROFILE.roleTitle)}
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-white">
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {PROFILE.email} · {PROFILE.phone} · {t(PROFILE.location)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-electric inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white active:opacity-80"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t(UI_COPY.resume.openPdf)}</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:text-white active:scale-95 active:opacity-80"
            >
              <Printer className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={requestClose}
              aria-label={t(UI_COPY.resume.close)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-slate-900/70 text-slate-300 transition hover:text-white active:scale-90 active:opacity-75"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300">{t(PROFILE.aboutBio)}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <GraduationCap className="h-4 w-4 text-blue-400" />
              <span>{t(UI_COPY.about.educationTitle)}</span>
            </h3>
            <div className="mt-3 space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="font-semibold text-white">{edu.institution}</div>
                  <div className="text-xs text-blue-300">{t(edu.program)}</div>
                  <div className="mt-1 font-mono text-xs text-emerald-300">GPAX {edu.gpax}</div>
                  <div className="mt-1.5 text-[11px] text-slate-400">
                    {edu.coursework.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Sparkles className="h-4 w-4 text-blue-400" />
              <span>{t(UI_COPY.about.strengthsTitle)}</span>
            </h3>
            <div className="mt-3 space-y-3">
              {STRENGTH_LIST.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="text-sm font-semibold text-white">{t(item.title)}</div>
                  <div className="mt-0.5 text-xs text-slate-300">{t(item.summary)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Code2 className="h-4 w-4 text-blue-400" />
            <span>Featured Projects</span>
          </h3>
          <div className="mt-3 space-y-3">
            {PROJECTS.map((project) => (
              <div key={project.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="font-semibold text-white">{t(project.title)}</div>
                <div className="mt-1 font-mono text-[11px] text-blue-300">
                  {project.techStack.join(' · ')}
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-300">
                  {project.features.map((feat, idx) => (
                    <li key={idx}>• {t(feat)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {CERTIFICATES.length > 0 && (
          <div className="mt-6">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <BadgeCheck className="h-4 w-4 text-blue-400" />
              <span>{t(UI_COPY.portfolio.tabs.certificates)}</span>
            </h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {CERTIFICATES.map((cert) => (
                <a
                  key={cert.id}
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-xs transition hover:border-blue-400/40"
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-white">{t(cert.title)}</div>
                    <div className="text-[11px] text-slate-400">{cert.issuer}</div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-blue-300">
                    {t(cert.issueDate)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <h3 className="font-display text-base font-bold text-white">
            {t(UI_COPY.portfolio.tabs.tech)}
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.id}
                className="rounded-full border border-blue-400/25 bg-blue-950/50 px-3 py-1 text-xs font-medium text-blue-200"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
