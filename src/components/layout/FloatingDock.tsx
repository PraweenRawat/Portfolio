import { ArrowDown, ArrowUp } from 'lucide-react';
import { STATIONS } from '../../data/stations';

interface FloatingDockProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export function FloatingDock({ activeIndex, onNavigate }: FloatingDockProps) {
  const canStepPrev = activeIndex > 0;
  const canStepNext = activeIndex < STATIONS.length - 1;

  return (
    <div className="pointer-events-none fixed right-0 bottom-3 left-0 z-40 flex justify-center px-2.5 sm:bottom-5 sm:px-4">
      <nav
        aria-label="Primary portfolio navigation"
        className="pointer-events-auto flex max-w-[calc(100vw-20px)] items-center gap-0.5 rounded-full border border-white/12 bg-[#0e1016]/88 p-1 shadow-[0_14px_38px_rgba(0,0,0,0.62)] backdrop-blur-xl sm:gap-1 sm:p-1.5"
      >
        <button
          type="button"
          onClick={() => canStepPrev && onNavigate(activeIndex - 1)}
          disabled={!canStepPrev}
          aria-label="Previous depth station"
          className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#a1a8b8] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4] disabled:cursor-not-allowed disabled:opacity-30 sm:inline-flex"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {STATIONS.map((station, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => onNavigate(idx)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] whitespace-nowrap uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4] sm:px-3.5 sm:text-[11px] sm:tracking-[0.08em] ${
                  isActive
                    ? 'bg-[#5eead4] font-semibold text-[#07080b] shadow-[0_0_16px_rgba(94,234,212,0.3)]'
                    : 'text-[#a1a8b8] hover:bg-white/6 hover:text-[#f4f5f7]'
                }`}
              >
                <span className="sm:hidden">{station.shortLabel}</span>
                <span className="hidden sm:inline">{station.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => canStepNext && onNavigate(activeIndex + 1)}
          disabled={!canStepNext}
          aria-label="Next depth station"
          className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#a1a8b8] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4] disabled:cursor-not-allowed disabled:opacity-30 sm:inline-flex"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
