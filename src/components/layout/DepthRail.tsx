import { STATIONS } from '../../data/stations';

interface DepthRailProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export function DepthRail({ activeIndex, onNavigate }: DepthRailProps) {
  return (
    <aside
      aria-label="Depth station indicator"
      className="depth-rail fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-6"
    >
      <div className="mb-1 font-mono text-[10px] tracking-[0.18em] text-[#6c7486] uppercase tabular-nums">
        DEPTH <span className="text-[#5eead4]">0{activeIndex}</span>/0{STATIONS.length - 1}
      </div>

      <nav className="flex flex-col items-end gap-2.5" aria-label="Section depth spine">
        {STATIONS.map((station, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={station.id}
              type="button"
              onClick={() => onNavigate(idx)}
              aria-label={`Jump to ${station.index} ${station.label}`}
              aria-current={isActive ? 'step' : undefined}
              className="depth-node group relative flex items-center gap-2.5 py-0.5 focus-visible:outline-none"
            >
              <span
                className={`depth-node-label rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase backdrop-blur-md ${
                  isActive
                    ? 'border-[#5eead4]/40 bg-[#0e1016]/95 text-[#5eead4]'
                    : 'border-white/10 bg-[#0e1016]/90 text-[#a1a8b8]'
                }`}
              >
                {station.index} · {station.label}
              </span>

              <span
                className={`flex items-center justify-center rounded-full transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#5eead4] ${
                  isActive
                    ? 'h-3 w-3 border border-[#5eead4] bg-[#5eead4]/25 shadow-[0_0_12px_rgba(94,234,212,0.45)]'
                    : 'h-2 w-2 border border-white/25 bg-white/10 group-hover:scale-125 group-hover:border-[#5eead4]/60'
                }`}
              >
                {isActive && <span className="h-1 w-1 rounded-full bg-[#ff5a36]" />}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
