import { useLanguage } from '../../context/LanguageContext';
import { PROFILE, UI_COPY } from '../../data/portfolioData';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-white/10 px-4 pb-20 pt-8 text-center sm:px-6 sm:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
        <span className="font-mono text-slate-300">{PROFILE.labTag}</span>
        <span>{t(UI_COPY.footer.rights)}</span>
      </div>
    </footer>
  );
}
