import { useEffect, useRef, useState } from 'react';
import { useHasFinePointer, useReducedMotion } from '../../hooks/usePortfolioMedia';

export function SpringCursor() {
  const hasFinePointer = useHasFinePointer();
  const reducedMotion = useReducedMotion();
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasFinePointer || reducedMotion) return;

    const pill = pillRef.current;
    if (!pill) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let vx = 0;
    let vy = 0;
    let rafId = 0;
    let active = false;
    let currentLabel = '';

    const stiffness = 0.16;
    const damping = 0.76;

    const step = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      vx = (vx + dx * stiffness) * damping;
      vy = (vy + dy * stiffness) * damping;
      currentX += vx;
      currentY += vy;

      pill.style.transform = `translate3d(${(currentX + 16).toFixed(1)}px, ${(currentY + 18).toFixed(1)}px, 0)`;

      if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08 && Math.abs(vx) < 0.08 && Math.abs(vy) < 0.08) {
        active = false;
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(step);
    };

    const wake = () => {
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = cursorEl?.dataset.cursor || '';

      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        setLabel(nextLabel);
        setVisible(Boolean(nextLabel));
      }

      wake();
    };

    const onMouseLeave = () => {
      currentLabel = '';
      setLabel('');
      setVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [hasFinePointer, reducedMotion]);

  if (!hasFinePointer || reducedMotion) return null;

  return (
    <div
      id="cursor-pill"
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[80] rounded-full border border-[#5eead4]/40 bg-[#0e1016]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#5eead4] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-opacity duration-150 ${
        visible && label ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
      }`}
    >
      {label}
    </div>
  );
}
