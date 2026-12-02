import { useEffect, useRef } from 'react';
import { useIsDesktop, useReducedMotion } from '../../hooks/usePortfolioMedia';

interface DepthBackgroundCanvasProps {
  activeIndex: number;
}

interface Mote {
  x: number;
  y: number;
  z: number;
  size: number;
  teal: boolean;
}

export function DepthBackgroundCanvas({ activeIndex }: DepthBackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(0);
  const prevIndexRef = useRef(activeIndex);
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (prevIndexRef.current !== activeIndex) {
      boostRef.current = 1;
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (reducedMotion || !isDesktop) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isHidden = document.hidden;

    const moteCount = 64;
    const motes: Mote[] = Array.from({ length: moteCount }, (_, i) => ({
      x: ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1 - 0.5,
      y: ((Math.sin(i * 19.913) * 19341.123) % 1 + 1) % 1 - 0.5,
      z: ((i / moteCount) * 0.9 + 0.1),
      size: 0.7 + (i % 3) * 0.45,
      teal: i % 5 !== 0,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const draw = () => {
      if (isHidden) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      boostRef.current *= 0.93;
      const speed = 0.00055 + boostRef.current * 0.0085;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = Math.max(width, height) * 0.72;

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.z -= speed;
        if (m.z <= 0.05) {
          m.z = 1.0;
        }

        const sx = cx + (m.x / m.z) * fov;
        const sy = cy + (m.y / m.z) * fov;

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

        const alpha = (1 - m.z) * (0.2 + boostRef.current * 0.25);
        ctx.fillStyle = m.teal
          ? `rgba(94, 234, 212, ${alpha.toFixed(3)})`
          : `rgba(255, 90, 54, ${(alpha * 0.85).toFixed(3)})`;

        const r = m.size * (1.25 - m.z * 0.6);
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isDesktop, reducedMotion]);

  return (
    <canvas
      id="depth-bg-canvas"
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
