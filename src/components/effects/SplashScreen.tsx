import { useEffect, useRef, useState } from 'react';
import { UI_COPY } from '../../data/portfolioData';
import { LightningShader } from './LightningShader';

interface SplashScreenProps {
  onComplete: () => void;
}

interface TextParticle {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  size: number;
  color: string;
  delay: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);
  const loadingWrapRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Combined 4.2s intro matching the reference clip (f_01 -> f_14):
  // - 0.0–1.55s: Glowing star particles rush inward from an outer ring to assemble the title (f_02 -> f_05)
  // - 1.2–3.7s: Crisp headline + Loading bar (0% -> 100%) while swaying/zooming lightning cuts across (f_06 -> f_12)
  // - 3.7–4.25s: Blur + subtle zoom dissolve out into the cosmic main site (f_13 -> f_14)
  useEffect(() => {
    const canvas = fxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalDuration = 4150;
    const convergeEnd = 1550;
    const startTime = performance.now();
    let rafId = 0;
    let finishTimeout: number | undefined;
    let cancelled = false;
    let lastPct = -1;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let stars: Array<{ x: number; y: number; r: number; a: number; blue: boolean }> = [];
    let particles: TextParticle[] = [];
    const meteors: ShootingStar[] = [];
    let nextMeteorAt = 300;

    const sampleTextParticles = () => {
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.max(30, Math.min(64, Math.floor(w * 0.052)));
      const gap = Math.max(3, Math.floor(fontSize / 14));
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `800 ${fontSize}px "Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif`;

      octx.fillStyle = '#f1f5f9';
      octx.fillText(UI_COPY.splash.line1, w * 0.5, h * 0.5 - fontSize * 0.78);
      octx.fillStyle = '#3b82f6';
      octx.fillText(UI_COPY.splash.line2, w * 0.5, h * 0.5 + fontSize * 0.28);

      const img = octx.getImageData(0, 0, w, h).data;
      const built: TextParticle[] = [];
      const cx = w * 0.5;
      const cy = h * 0.5 - fontSize * 0.25;

      for (let y = Math.floor(h * 0.3); y < Math.floor(h * 0.72); y += gap) {
        for (let x = Math.floor(w * 0.12); x < Math.floor(w * 0.88); x += gap) {
          const idx = (y * w + x) * 4;
          const alpha = img[idx + 3];
          if (alpha > 110) {
            const isBlue = img[idx + 2] > img[idx] + 40;
            // Launch from an outer cosmic ring (matching f_02 & f_03!)
            const angle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 0.45;
            const ringDist = Math.max(w, h) * (0.36 + Math.random() * 0.26);
            built.push({
              tx: x,
              ty: y,
              sx: cx + Math.cos(angle) * ringDist,
              sy: cy + Math.sin(angle) * ringDist,
              size: 1.05 + Math.random() * 1.15,
              color: isBlue ? 'rgba(96, 165, 250,' : 'rgba(241, 245, 249,',
              delay: Math.random() * 0.24,
            });
          }
        }
      }
      particles = built;
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(180, Math.floor((w * h) / 9000));
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.3,
        a: Math.random() * 0.68 + 0.2,
        blue: i % 4 === 0,
      }));

      sampleTextParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnMeteor = () => {
      const angle = Math.PI * 0.22 + (Math.random() - 0.5) * 0.14;
      const speed = 7 + Math.random() * 4;
      meteors.push({
        x: Math.random() * w * 0.85,
        y: Math.random() * h * 0.45,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 75 + Math.random() * 65,
        life: 0,
        maxLife: 40 + Math.random() * 24,
      });
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;

      ctx.clearRect(0, 0, w, h);

      // 1. Crisp cosmic stars
      for (const s of stars) {
        ctx.fillStyle = s.blue ? `rgba(147, 197, 253, ${s.a})` : `rgba(226, 238, 255, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Shooting stars (seen throughout f_01 -> f_12 in the clip!)
      if (elapsed >= nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = elapsed + 850 + Math.random() * 750;
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        const p = m.life / m.maxLife;
        const fade = Math.sin(Math.min(1, p) * Math.PI);
        const mag = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / mag) * m.len;
        const ty = m.y - (m.vy / mag) * m.len;
        const grad = ctx.createLinearGradient(tx, ty, m.x, m.y);
        grad.addColorStop(0, 'rgba(96, 165, 250, 0)');
        grad.addColorStop(0.7, `rgba(147, 197, 253, ${(0.5 * fade).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }

      // 3. Imploding star particles forming the Welcome title (f_02 -> f_05)
      if (elapsed < convergeEnd + 360) {
        const fadeOut =
          elapsed > convergeEnd ? Math.max(0, 1 - (elapsed - convergeEnd) / 360) : 1;
        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const local = Math.max(0, Math.min(1, (elapsed / convergeEnd - pt.delay) / (1 - pt.delay)));
          // Smooth cubic ease-out implosion
          const ease = 1 - Math.pow(1 - local, 3);
          const px = pt.sx + (pt.tx - pt.sx) * ease;
          const py = pt.sy + (pt.ty - pt.sy) * ease;
          const alpha = Math.min(1, local * 2.2) * fadeOut * 0.92;
          if (alpha > 0.02) {
            ctx.fillStyle = `${pt.color}${alpha.toFixed(2)})`;
            ctx.fillRect(px, py, pt.size, pt.size);
          }
        }
      }

      // 4. Cross-fade crisp DOM title in as particles lock into place + drive Loading bar
      const titleIn = Math.max(0, Math.min(1, (elapsed - (convergeEnd - 320)) / 420));
      if (titleWrapRef.current) {
        titleWrapRef.current.style.opacity = titleIn.toFixed(3);
        const zoomScale = 0.92 + 0.08 * (1 - Math.pow(1 - titleIn, 3));
        titleWrapRef.current.style.transform = `scale(${zoomScale.toFixed(4)})`;
      }

      const loadStart = 950;
      const loadRatio = Math.max(0, Math.min(1, (elapsed - loadStart) / (totalDuration - loadStart)));
      const loadEased = 1 - Math.pow(1 - loadRatio, 1.25);

      if (loadingWrapRef.current) {
        const barFade = Math.max(0, Math.min(1, (elapsed - 700) / 350));
        loadingWrapRef.current.style.opacity = barFade.toFixed(3);
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${loadEased.toFixed(4)})`;
      }

      const pct = Math.min(100, Math.round(loadEased * 100));
      if (pct !== lastPct && pctRef.current) {
        pctRef.current.textContent = `${pct}%`;
        lastPct = pct;
      }

      if (elapsed < totalDuration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setExiting(true);
        finishTimeout = window.setTimeout(() => {
          if (!cancelled) onCompleteRef.current();
        }, 620);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
      if (finishTimeout !== undefined) window.clearTimeout(finishTimeout);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#020617] transition-all duration-700 ease-out will-change-[opacity,transform,filter] ${
        exiting ? 'pointer-events-none scale-105 opacity-0 blur-md' : 'scale-100 opacity-100 blur-0'
      }`}
    >
      {/* Layer 0: Exact same cosmic blue nebulas as StarfieldBackground + stars + shooting stars + particle title implosion */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-[12%] -top-[18%] h-[680px] w-[680px] rounded-full opacity-55 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(29, 78, 216, 0.55) 0%, rgba(2, 6, 23, 0) 70%)',
          }}
        />
        <div
          className="absolute -right-[10%] top-[28%] h-[580px] w-[580px] rounded-full opacity-40 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.45) 0%, rgba(2, 6, 23, 0) 70%)',
          }}
        />
        <div
          className="absolute bottom-[4%] left-[25%] h-[520px] w-[640px] rounded-full opacity-35 blur-[140px]"
          style={{
            background: 'radial-gradient(circle, rgba(30, 64, 175, 0.5) 0%, rgba(2, 6, 23, 0) 70%)',
          }}
        />
        <canvas ref={fxCanvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* Layer 1: Solid Welcome heading (cross-fades in as particles converge) + Loading bar */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6 text-center">
        <div
          ref={titleWrapRef}
          className="opacity-0 will-change-[transform,opacity]"
        >
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-100 drop-shadow-[0_4px_26px_rgba(37,99,235,0.65)] sm:text-6xl">
            {UI_COPY.splash.line1}
          </h1>
          <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#3b82f6] drop-shadow-[0_0_32px_rgba(59,130,246,0.75)] sm:text-6xl">
            {UI_COPY.splash.line2}
          </h2>
        </div>

        <div
          ref={loadingWrapRef}
          className="mt-8 w-full max-w-xs opacity-0 will-change-opacity"
        >
          <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-wider text-slate-200/90">
            <span>{UI_COPY.splash.loading}</span>
            <span ref={pctRef} className="font-mono">
              0%
            </span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              ref={barRef}
              className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-white shadow-[0_0_12px_#3b82f6] will-change-transform"
            />
          </div>
        </div>
      </div>

      {/* Layer 2: 2D domain-warped FBM contour lightning with pinching loops, sway & zoom */}
      <LightningShader
        hue={214}
        speed={1.12}
        intensity={1.12}
        size={1.45}
        resolutionScale={0.65}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full mix-blend-screen will-change-transform"
      />
    </div>
  );
}
