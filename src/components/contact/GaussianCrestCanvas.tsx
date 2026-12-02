import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';

interface GaussianCrestCanvasProps {
  isActive: boolean;
}

export function GaussianCrestCanvas({ isActive }: GaussianCrestCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isInViewportRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(260, rect.width);
      height = Math.max(96, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const baseY = height - 20;
      const amp = height - 34;
      const phase = reducedMotion ? 0 : now * 0.0014;

      // Baseline + sigma ticks
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(16, baseY);
      ctx.lineTo(width - 16, baseY);
      ctx.stroke();

      const sigmas = [-2, -1, 0, 1, 2];
      sigmas.forEach((s) => {
        const x = width * 0.5 + (s / 3.2) * (width * 0.44);
        ctx.strokeStyle = s === 0 ? 'rgba(255, 90, 54, 0.45)' : 'rgba(94, 234, 212, 0.28)';
        ctx.beginPath();
        ctx.moveTo(x, baseY - 4);
        ctx.lineTo(x, baseY + 4);
        ctx.stroke();

        ctx.fillStyle = s === 0 ? '#ff5a36' : '#6c7486';
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(s === 0 ? 'μ' : `${s > 0 ? '+' : ''}${s}σ`, x, height - 5);
      });

      // Multi-layered stippled Gaussian arcs
      const cols = Math.min(96, Math.floor(width / 8));
      for (let i = 0; i <= cols; i++) {
        const u = i / cols;
        const z = (u - 0.5) * 6.4;
        const gx = 16 + u * (width - 32);
        const density = Math.exp(-0.5 * z * z);

        for (let layer = 0; layer < 3; layer++) {
          const scale = 1 - layer * 0.24;
          const gy = baseY - density * amp * scale;
          const pulse = reducedMotion ? 0.65 : 0.45 + 0.35 * Math.sin(phase + i * 0.25 + layer);
          const isPeak = Math.abs(z) < 0.28 && layer === 0;

          ctx.fillStyle = isPeak
            ? `rgba(255, 90, 54, ${Math.min(0.95, pulse + 0.2).toFixed(2)})`
            : `rgba(94, 234, 212, ${(density * pulse * 0.78 + 0.12).toFixed(2)})`;

          ctx.beginPath();
          ctx.arc(gx, gy, isPeak ? 2.2 : 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const canAnimate = () =>
      !reducedMotion && isActive && isInViewportRef.current && !document.hidden;

    const loop = (now: number) => {
      draw(now);
      if (canAnimate()) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (canAnimate()) {
        rafId = requestAnimationFrame(loop);
      } else {
        draw(performance.now());
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewportRef.current = Boolean(entries[0]?.isIntersecting);
        sync();
      },
      { threshold: 0.05 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', sync);
    sync();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [isActive, reducedMotion]);

  return (
    <canvas
      id="footer-crest-canvas"
      ref={canvasRef}
      aria-hidden="true"
      className="h-28 w-full"
    />
  );
}
