import { useEffect, useState } from 'react';

export function ScrollProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setPct(0);
        return;
      }
      setPct(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#38bdf8] shadow-[0_0_12px_rgba(96,165,250,0.85)] transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
