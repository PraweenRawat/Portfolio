import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/._-';
const TARGET_STATUS = 'PRAWEEN SINGH RAWAT // MODEL STUDIO VIEWPORT';

export function EntryCurtain() {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'decode' | 'parting' | 'done'>(() =>
    reducedMotion ? 'done' : 'decode'
  );
  const [decodedText, setDecodedText] = useState(TARGET_STATUS);

  useEffect(() => {
    if (reducedMotion) return;

    let frame = 0;
    const totalFrames = 14;
    const decodeTimer = window.setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * TARGET_STATUS.length);
      const next = TARGET_STATUS.split('')
        .map((char, idx) => {
          if (char === ' ' || char === '/') return char;
          if (idx < revealCount) return char;
          return GLYPHS[(idx * 7 + frame * 3) % GLYPHS.length];
        })
        .join('');
      setDecodedText(next);
      if (frame >= totalFrames) {
        window.clearInterval(decodeTimer);
        setDecodedText(TARGET_STATUS);
      }
    }, 24);

    // Part smoothly at 360ms, complete total sequence near ~840ms without blocking pointer input
    const partTimer = window.setTimeout(() => setPhase('parting'), 340);
    const doneTimer = window.setTimeout(() => setPhase('done'), 840);

    return () => {
      window.clearInterval(decodeTimer);
      window.clearTimeout(partTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reducedMotion]);

  if (reducedMotion || phase === 'done') return null;

  const isParting = phase === 'parting';

  return (
    <div
      id="entry-curtain"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] flex overflow-hidden"
    >
      {/* Left split veil */}
      <div
        className="h-full w-1/2 border-r border-white/10 bg-[#07080b] transition-transform duration-[480ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: isParting ? 'translateX(-100%)' : 'translateX(0)',
        }}
      />

      {/* Right split veil */}
      <div
        className="h-full w-1/2 border-l border-white/10 bg-[#07080b] transition-transform duration-[480ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: isParting ? 'translateX(100%)' : 'translateX(0)',
        }}
      />

      {/* Center geometric mark + decoded telemetry label */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-250"
        style={{ opacity: isParting ? 0 : 1 }}
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#5eead4]/35 bg-[#0e1016] shadow-[0_0_24px_rgba(94,234,212,0.14)]">
          <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
            <path
              d="M5 24 C10 24, 13 10, 18 10 C23 10, 26 24, 31 24"
              stroke="#5eead4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="18" cy="10" r="2.6" fill="#ff5a36" />
          </svg>
        </div>
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#5eead4] uppercase">
          {decodedText}
        </p>
      </div>
    </div>
  );
}
