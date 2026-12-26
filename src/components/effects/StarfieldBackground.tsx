import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
  driftY: number;
  sparkle: boolean;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const starCount = Math.min(220, Math.floor((width * height) / 7200));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.55 + 0.35,
      alpha: Math.random() * 0.72 + 0.2,
      speed: Math.random() * 0.022 + 0.008,
      phase: Math.random() * Math.PI * 2,
      driftY: Math.random() * 0.16 + 0.04,
      sparkle: Math.random() < 0.08,
    }));

    const meteors: Meteor[] = [];
    let lastMeteor = 0;

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.85;
      const startY = Math.random() * height * 0.42;
      const angle = Math.PI * 0.21 + (Math.random() - 0.5) * 0.14;
      const speed = 8.5 + Math.random() * 4.5;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 80,
        life: 0,
        maxLife: 42 + Math.random() * 24,
      });
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReduced) {
          star.y -= star.driftY;
          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
        }

        const twinkle = prefersReduced
          ? star.alpha
          : star.alpha * (0.5 + 0.5 * Math.sin(time * 0.0024 * star.speed * 100 + star.phase));

        ctx.fillStyle = `rgba(226, 238, 255, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point cross sparkle on bright stars
        if (star.sparkle && twinkle > 0.58) {
          const arm = star.radius * 3.4;
          ctx.strokeStyle = `rgba(191, 219, 254, ${(twinkle * 0.65).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(star.x - arm, star.y);
          ctx.lineTo(star.x + arm, star.y);
          ctx.moveTo(star.x, star.y - arm);
          ctx.lineTo(star.x, star.y + arm);
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        if (time - lastMeteor > 2100 && Math.random() < 0.045) {
          spawnMeteor();
          lastMeteor = time;
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;
          const progress = m.life / m.maxLife;
          const fade = Math.sin(Math.min(1, progress) * Math.PI);
          const mag = Math.hypot(m.vx, m.vy);
          const tx = m.x - (m.vx / mag) * m.length;
          const ty = m.y - (m.vy / mag) * m.length;

          const grad = ctx.createLinearGradient(tx, ty, m.x, m.y);
          grad.addColorStop(0, 'rgba(59, 130, 246, 0)');
          grad.addColorStop(0.68, `rgba(147, 197, 253, ${(0.55 * fade).toFixed(3)})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${(0.98 * fade).toFixed(3)})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();

          // Bright meteor head glow
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.9 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
          }
        }

        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      setSize();
      for (const s of stars) {
        s.x = Math.random() * width;
        s.y = Math.random() * height;
      }
      if (prefersReduced) drawFrame(0);
    };

    window.addEventListener('resize', handleResize);
    drawFrame(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020617]" aria-hidden="true">
      {/* Slowly drifting ambient cosmic blue nebulas */}
      <div
        className="animate-nebula-a absolute -left-[12%] -top-[18%] h-[700px] w-[700px] rounded-full opacity-55 blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(29, 78, 216, 0.62) 0%, rgba(2, 6, 23, 0) 70%)' }}
      />
      <div
        className="animate-nebula-b absolute -right-[10%] top-[24%] h-[600px] w-[600px] rounded-full opacity-45 blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(37, 99, 235, 0.5) 0%, rgba(2, 6, 23, 0) 70%)' }}
      />
      <div
        className="animate-nebula-c absolute bottom-[4%] left-[25%] h-[540px] w-[660px] rounded-full opacity-40 blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(30, 64, 175, 0.55) 0%, rgba(2, 6, 23, 0) 70%)' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
