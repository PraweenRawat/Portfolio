import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';

interface SvgFiltersProps {
  stationPulseKey: number;
}

export function SvgFilters({ stationPulseKey }: SvgFiltersProps) {
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || stationPulseKey === 0) return;
    const el = dispRef.current;
    if (!el) return;

    let rafId = 0;
    const start = performance.now();
    const duration = 420;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Bell-like quick shimmer pulse 0 -> 5 -> 0
      const scale = Math.sin(t * Math.PI) * 5;
      el.setAttribute('scale', scale.toFixed(2));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.setAttribute('scale', '0');
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      el.setAttribute('scale', '0');
    };
  }, [stationPulseKey, reducedMotion]);

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <defs>
        {/* Liquid gooey segmented pill filter with expanded vertical bounds */}
        <filter id="goo-filter" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>

        {/* Subtle displacement pulse on station arrival */}
        <filter id="divider-turbulence" x="-10%" y="-50%" width="120%" height="200%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.08"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            ref={dispRef}
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
