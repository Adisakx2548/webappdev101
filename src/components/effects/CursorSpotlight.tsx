import { useEffect, useRef } from 'react';

export function CursorSpotlight() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only enable on desktop fine-pointer devices and respect reduced motion
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const glow = glowRef.current;
    let targetX = -400;
    let targetY = -400;
    let curX = -400;
    let curY = -400;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (glow) glow.style.opacity = '1';

      // Update local spotlight coordinates (--mx, --my) on any hovered card under the cursor
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>('.spotlight-surface') : null;
      if (el) {
        const rect = el.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        el.style.setProperty('--mx', `${lx}px`);
        el.style.setProperty('--my', `${ly}px`);
      }

      // Subtle 3D magnetic tilt on hovered tilt cards
      const tiltEl = e.target instanceof Element ? e.target.closest<HTMLElement>('.tilt-surface') : null;
      if (tiltEl) {
        const rect = tiltEl.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = px * 7;
        const rotX = -py * 7;
        tiltEl.style.setProperty('--rx', `${rotX.toFixed(2)}deg`);
        tiltEl.style.setProperty('--ry', `${rotY.toFixed(2)}deg`);
      }
    };

    const handleLeaveCard = (e: MouseEvent) => {
      const tiltEl = e.target instanceof Element ? e.target.closest<HTMLElement>('.tilt-surface') : null;
      if (tiltEl) {
        tiltEl.style.setProperty('--rx', '0deg');
        tiltEl.style.setProperty('--ry', '0deg');
      }
    };

    const handleLeaveWindow = () => {
      if (glow) glow.style.opacity = '0';
    };

    const animate = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      if (glow) {
        glow.style.transform = `translate3d(${curX - 180}px, ${curY - 180}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseout', handleLeaveCard, { passive: true });
    document.addEventListener('mouseleave', handleLeaveWindow);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseout', handleLeaveCard);
      document.removeEventListener('mouseleave', handleLeaveWindow);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, rgba(37, 99, 235, 0.06) 42%, rgba(2, 6, 23, 0) 70%)',
        willChange: 'transform',
      }}
    />
  );
}
