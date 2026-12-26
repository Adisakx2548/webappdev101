import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY, type CredentialItem } from '../../data/portfolioData';

interface CertificateModalProps {
  certificate: CredentialItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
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
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, requestClose]);

  if (!certificate) return null;

  return (
    <div
      className={`${
        closing ? 'animate-backdrop-out' : 'animate-backdrop-in'
      } fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-4`}
      role="dialog"
      aria-modal="true"
      aria-label={t(certificate.title)}
      onClick={requestClose}
    >
      <div
        className={`${
          closing ? 'animate-modal-out' : 'animate-modal-in'
        } cosmic-scroll max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-blue-400/25 bg-[#071026]/95 p-5 shadow-2xl sm:p-8`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[11px] font-medium text-blue-300">
              {certificate.issuer} · {t(certificate.issueDate)}
            </p>
            <h2 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
              {t(certificate.title)}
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

        {certificate.imageUrl && (
          <div className="mt-5 overflow-hidden rounded-xl bg-white p-1.5 shadow-xl">
            <img
              src={certificate.imageUrl}
              alt={t(certificate.title)}
              className="h-auto w-full rounded-lg object-contain"
            />
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-slate-300">
          {t(certificate.description)}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-slate-200"
            >
              {skill}
            </span>
          ))}
        </div>

        {certificate.verifyUrl && (
          <div className="mt-5 border-t border-white/10 pt-4">
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-electric inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t(UI_COPY.portfolio.modal.verify)}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
