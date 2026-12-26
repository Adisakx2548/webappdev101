export function TechIcon({ id, className = 'h-12 w-12' }: { id: string; className?: string }) {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path fill="#E44D26" d="M10 6l4 44 18 6 18-6 4-44H10z" />
          <path fill="#F16529" d="M32 10v42l14.5-4.5L50 10H32z" />
          <path fill="#EBEBEB" d="M32 25H21.5l-.7-7.5H32V11H14l1.7 19.5H32V25zm0 16.2l-8.1-2.2-.5-5.8h-6.6l1 11.1L32 48.2v-7z" />
          <path fill="#FFFFFF" d="M32 25v6h7.7l-.7 8-7 1.9v7l13.2-3.7 1.7-19.2H32zm0-14v6.5h15.2l.6-6.5H32z" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path fill="#264DE4" d="M10 6l4 44 18 6 18-6 4-44H10z" />
          <path fill="#2965F1" d="M32 10v42l14.5-4.5L50 10H32z" />
          <path fill="#EBEBEB" d="M32 24.5H19.8l.5 6H32v-6zm0-13.5H14.2l.6 6.2H32V11zm0 29.8l-7.5-2-.5-5.3h-6.3l1 10.6L32 47.8v-7z" />
          <path fill="#FFFFFF" d="M32 24.5v6h7.8l-.8 8.3-7 2v7l13.1-3.7L47 24.5H32zm0-13.5v6.2h14.6l-.5 7.3H32h15.7L49 11H32z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="8" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M36 45.2c1.2 2 2.8 3.4 5.5 3.4 2.3 0 3.8-1.1 3.8-2.7 0-1.9-1.5-2.6-4-3.7l-1.4-.6c-4-1.7-6.6-3.8-6.6-8.3 0-4.1 3.1-7.3 8.1-7.3 3.5 0 6 1.2 7.8 4.4l-4.3 2.7c-.9-1.7-2-2.4-3.5-2.4-1.6 0-2.6 1-2.6 2.4 0 1.7 1 2.3 3.4 3.4l1.4.6c4.7 2 7.3 4.1 7.3 8.7 0 5-3.9 7.7-9.2 7.7-5.1 0-8.4-2.4-10.1-5.6l4.4-2.7zm-17.2.4c.8 1.5 1.6 2.8 3.5 2.8 1.8 0 2.9-.7 2.9-3.4V26.5h5.5v18.7c0 5.7-3.3 8.3-8.2 8.3-4.4 0-6.9-2.3-8.2-5l4.5-2.9z"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="8" fill="#3178C6" />
          <text
            x="33"
            y="45"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="24"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M32 16c-7.5 0-12.2 3.7-14 11.2 2.8-3.7 6.1-5.1 9.8-4.2 2.1.5 3.6 2.1 5.3 3.8 2.7 2.7 5.8 5.9 12.6 5.9 7.5 0 12.2-3.7 14-11.2-2.8 3.7-6.1 5.1-9.8 4.2-2.1-.5-3.6-2.1-5.3-3.8C41.9 19.2 38.8 16 32 16zM18.3 32.7c-7.5 0-12.2 3.7-14 11.2 2.8-3.7 6.1-5.1 9.8-4.2 2.1.5 3.6 2.1 5.3 3.8 2.7 2.7 5.8 5.9 12.6 5.9 7.5 0 12.2-3.7 14-11.2-2.8 3.7-6.1 5.1-9.8 4.2-2.1-.5-3.6-2.1-5.3-3.8-2.7-2.7-5.8-5.9-12.6-5.9z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="5" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="2.8">
            <ellipse cx="32" cy="32" rx="25" ry="9.5" />
            <ellipse cx="32" cy="32" rx="25" ry="9.5" transform="rotate(60 32 32)" />
            <ellipse cx="32" cy="32" rx="25" ry="9.5" transform="rotate(120 32 32)" />
          </g>
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#090d16" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" />
          <path d="M22 44V20l26 30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="42" y1="20" x2="42" y2="35" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="vite-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id="vite-b" x1="0.3" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#FFEA83" />
              <stop offset="60%" stopColor="#FFDD35" />
              <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path fill="url(#vite-a)" d="M56.5 13.8L33.4 55.2c-.6 1.1-2.2 1.1-2.8 0L7.5 13.8c-.7-1.2.3-2.6 1.7-2.4L32 15.5c.3.1.6.1.9 0l22-4.1c1.3-.2 2.3 1.2 1.6 2.4z" />
          <path fill="url(#vite-b)" d="M42.8 6L26 9.3c-.4.1-.7.4-.7.8l-1 17.5c0 .5.5.9 1 .8l4.7-1.1c.6-.1 1.1.4 1 1l-1.4 6.8c-.1.6.4 1.1 1 .9l2.9-.9c.6-.2 1.1.3 1 .9l-2.2 10.6c-.1.7.8 1.1 1.2.5l.4-.6L46.4 20.6c.3-.6-.2-1.3-.9-1.1l-4.8.9c-.6.1-1.1-.4-.9-1l3.7-12.6c.1-.5-.2-.9-.7-.8z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path fill="#68A063" d="M32 6L55 19.3v25.4L32 58 9 44.7V19.3L32 6z" />
          <path fill="#0b152d" d="M32 12L50 22.3v19.4L32 52 14 41.7V22.3L32 12z" opacity="0.28" />
          <text x="32" y="38" textAnchor="middle" fill="#D9F99D" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            JS
          </text>
        </svg>
      );
    case 'restapi':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="7" y="10" width="50" height="44" rx="10" fill="#0f294a" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M22 25l-7 7 7 7M42 25l7 7-7 7M35 21l-6 22" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="18" rx="18" ry="8" fill="#336791" stroke="#93c5fd" strokeWidth="2" />
          <path d="M14 18v14c0 4.4 8 8 18 8s18-3.6 18-8V18" fill="#254e70" stroke="#93c5fd" strokeWidth="2" />
          <path d="M14 32v14c0 4.4 8 8 18 8s18-3.6 18-8V32" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="2" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="13" y="13" width="38" height="38" rx="6" fill="#F05032" transform="rotate(45 32 32)" />
          <line x1="25" y1="22" x2="39" y2="36" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="32" y1="29" x2="32" y2="43" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="25" cy="22" r="4" fill="#FFFFFF" />
          <circle cx="32" cy="29" r="4" fill="#FFFFFF" />
          <circle cx="39" cy="36" r="4" fill="#FFFFFF" />
          <circle cx="32" cy="43" r="4" fill="#FFFFFF" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#0f172a" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
          <path
            fill="#FFFFFF"
            d="M32 14c-9.9 0-18 8.1-18 18.1 0 8 5.2 14.8 12.3 17.2.9.2 1.2-.4 1.2-.9v-3.1c-5 1.1-6.1-2.4-6.1-2.4-.8-2.1-2-2.6-2-2.6-1.6-1.1.1-1.1.1-1.1 1.8.1 2.7 1.8 2.7 1.8 1.6 2.8 4.2 2 5.2 1.5.2-1.2.6-2 1.1-2.4-4-.5-8.2-2-8.2-9 0-2 .7-3.6 1.8-4.9-.2-.5-.8-2.3.2-4.8 0 0 1.5-.5 4.9 1.8 1.4-.4 3-.6 4.5-.6s3.1.2 4.5.6c3.4-2.3 4.9-1.8 4.9-1.8 1 2.5.4 4.3.2 4.8 1.1 1.3 1.8 2.9 1.8 4.9 0 7-4.2 8.5-8.2 9 .6.5 1.2 1.6 1.2 3.3v4.9c0 .5.3 1.1 1.2.9 7.1-2.4 12.3-9.2 12.3-17.2C50 22.1 41.9 14 32 14z"
          />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#030712" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <path fill="#FFFFFF" d="M32 17l16 27H16L32 17z" />
        </svg>
      );
    case 'lineapi':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="6" width="52" height="52" rx="14" fill="#06C755" />
          <path
            fill="#FFFFFF"
            d="M32 16c-10.5 0-19 6.9-19 15.3 0 7.6 6.7 13.9 15.8 15.1.6.1 1.4.4 1.6.9.2.5.1 1.2.1 1.7l-.3 1.6c-.1.5-.4 1.9 1.7 1 2.1-.9 11.4-6.7 15.5-11.5 2.9-3.1 3.6-6.2 3.6-8.8C51 22.9 42.5 16 32 16z"
          />
          <text x="32" y="35" textAnchor="middle" fill="#06C755" fontSize="11.5" fontWeight="900" fontFamily="Plus Jakarta Sans, sans-serif">
            LINE
          </text>
        </svg>
      );
  }
}

export function SocialBadgeIcon({ platform }: { platform: 'linkedin' | 'instagram' | 'github' | 'mail' | 'phone' }) {
  if (platform === 'mail') {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-900/40">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      </div>
    );
  }
  if (platform === 'phone') {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-900/40">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
        </svg>
      </div>
    );
  }
  if (platform === 'linkedin') {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-lg shadow-blue-900/40">
        <span className="font-display text-lg font-extrabold leading-none">in</span>
      </div>
    );
  }
  if (platform === 'instagram') {
    return (
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-lg shadow-pink-900/35"
        style={{ background: 'linear-gradient(135deg, #f58529 0%, #dd2a7b 52%, #8134af 100%)' }}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0f172a] text-white shadow-lg shadow-black/40">
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0112 6.83c.85 0 1.7.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0022 12.23C22 6.58 17.52 2 12 2z" />
      </svg>
    </div>
  );
}
