import { useCallback, useEffect, useState } from 'react';
import { Code2, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY, type ProjectItem } from '../../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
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
    setClosing(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, requestClose]);

  if (!project) return null;

  return (
    <div
      className={`${
        closing ? 'animate-backdrop-out' : 'animate-backdrop-in'
      } fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-4`}
      role="dialog"
      aria-modal="true"
      aria-label={t(project.title)}
      onClick={requestClose}
    >
      <div
        className={`${
          closing ? 'animate-modal-out' : 'animate-modal-in'
        } cosmic-scroll max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-blue-400/25 bg-[#071026]/95 p-5 shadow-2xl sm:p-7`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal clean header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium text-blue-300">
              {project.category} · {t(project.role)}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-snug text-white">
              {t(project.title)}
            </h2>
          </div>
          <button
            type="button"
            onClick={requestClose}
            aria-label={t(UI_COPY.portfolio.modal.close)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-slate-900/70 text-slate-300 transition hover:text-white active:scale-90 active:opacity-75"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Concise summary */}
        <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
          {t(project.overview)}
        </p>

        {/* Clean bullet list — zero checkmarks, zero clutter */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-blue-300">
            {t(UI_COPY.portfolio.modal.features)}
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <span>{t(feat)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-electric inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t(UI_COPY.portfolio.modal.liveDemo)}</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-blue-400/50 hover:text-white active:scale-95"
              >
                <Code2 className="h-4 w-4" />
                <span>{t(UI_COPY.portfolio.modal.sourceCode)}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
