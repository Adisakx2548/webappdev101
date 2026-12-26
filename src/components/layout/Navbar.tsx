import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { UI_COPY } from '../../data/portfolioData';

type NavKey = 'home' | 'about' | 'portfolio' | 'contact';

const NAV_ITEMS: Array<{ id: NavKey; labelKey: NavKey }> = [
  { id: 'home', labelKey: 'home' },
  { id: 'about', labelKey: 'about' },
  { id: 'portfolio', labelKey: 'portfolio' },
  { id: 'contact', labelKey: 'contact' },
];

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [active, setActive] = useState<NavKey>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id as NavKey);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: NavKey) => {
    setActive(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((i) => i.id === active)
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-5 sm:px-4">
        <nav
          aria-label="Primary navigation"
          className="pill-nav pointer-events-auto relative grid w-full max-w-[360px] grid-cols-4 items-center rounded-full p-1 sm:w-auto sm:max-w-none sm:p-1.5"
        >
          {/* Sliding glowing active pill */}
          <div
            className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc((100%-0.5rem)/4)] rounded-full border border-blue-400/30 bg-gradient-to-b from-[#1e3a8a]/90 to-[#172554]/90 shadow-[0_0_20px_rgba(37,99,235,0.45)] sm:bottom-1.5 sm:left-1.5 sm:top-1.5 sm:w-[calc((100%-0.75rem)/4)]"
            style={{
              transform: `translateX(${activeIdx * 100}%)`,
              transition: 'transform 460ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
            aria-hidden="true"
          />

          {/* Signature floating white mascot peeking above the active tab */}
          <div
            className="pointer-events-none absolute -top-[21px] left-1 flex w-[calc((100%-0.5rem)/4)] justify-center sm:-top-[27px] sm:left-1.5 sm:w-[calc((100%-0.75rem)/4)]"
            style={{
              transform: `translateX(${activeIdx * 100}%)`,
              transition: 'transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
            aria-hidden="true"
          >
            <div className="animate-mascot drop-shadow-[0_4px_12px_rgba(255,255,255,0.35)]">
              <svg viewBox="0 0 40 34" className="h-6 w-7 sm:h-8 sm:w-9" fill="none">
                <path d="M11 26L15 21L21 26L16 32L11 26Z" fill="#F8FAFC" />
                <circle cx="22" cy="14" r="10.5" fill="#FFFFFF" />
                <circle cx="18.5" cy="13.5" r="1.8" fill="#0F172A" />
                <circle cx="25.5" cy="13.5" r="1.8" fill="#0F172A" />
                <path
                  d="M19.5 18.2C20.8 19.3 23.2 19.3 24.5 18.2"
                  stroke="#0F172A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`relative z-10 whitespace-nowrap rounded-full px-2 py-2 text-center text-[11px] font-semibold transition-colors active:opacity-75 sm:px-6 sm:text-sm ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {t(UI_COPY.nav[item.labelKey])}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Accessible language switcher: bottom-right on mobile so top nav never collides, top-right on tablet/desktop */}
      <button
        type="button"
        onClick={toggleLang}
        aria-label="Toggle language"
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-slate-500/30 bg-[#070f24]/88 px-3 py-2 text-xs font-semibold text-slate-200 shadow-lg backdrop-blur-md transition hover:border-blue-400/50 hover:text-white active:scale-95 sm:bottom-auto sm:right-4 sm:top-5 sm:shadow-none"
      >
        <Globe className="h-3.5 w-3.5 text-blue-400" />
        <span>{lang === 'th' ? 'TH' : 'EN'}</span>
      </button>
    </>
  );
}
