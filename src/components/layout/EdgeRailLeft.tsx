import { Activity } from 'lucide-react';

interface EdgeRailLeftProps {
  showFps: boolean;
  onToggleFps: () => void;
  fpsValue: number;
}

export function EdgeRailLeft({ showFps, onToggleFps, fpsValue }: EdgeRailLeftProps) {
  return (
    <aside
      aria-label="Telemetry edge indicator"
      className="fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 flex-col items-center gap-5 min-[1120px]:flex"
    >
      <div className="h-14 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

      <span
        className="font-mono text-[10px] tracking-[0.26em] text-[#6c7486] uppercase select-none"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        DS // DA // ML
      </span>

      <button
        type="button"
        onClick={onToggleFps}
        title="Toggle FPS telemetry HUD"
        aria-pressed={showFps}
        className={`flex flex-col items-center gap-1 rounded-full border px-1.5 py-2 font-mono text-[9px] tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4] ${
          showFps
            ? 'border-[#5eead4]/45 bg-[#5eead4]/10 text-[#5eead4]'
            : 'border-white/10 bg-[#0e1016]/75 text-[#6c7486] hover:border-white/25 hover:text-[#a1a8b8]'
        }`}
      >
        <Activity className="h-3 w-3" aria-hidden="true" />
        <span className="tabular-nums">{showFps ? `${fpsValue}` : 'FPS'}</span>
      </button>

      <div className="h-14 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
    </aside>
  );
}
