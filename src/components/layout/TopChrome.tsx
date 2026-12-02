import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { STATIONS } from '../../data/stations';

interface TopChromeProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
  onToggleTerminal: () => void;
}

function formatClock(tz: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function TopChrome({ activeIndex, onNavigate, onToggleTerminal }: TopChromeProps) {
  const { profile } = portfolioData;
  const [clock, setClock] = useState(() => formatClock(profile.timezone));

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock(profile.timezone)), 30_000);
    return () => window.clearInterval(id);
  }, [profile.timezone]);

  const currentStation = STATIONS[activeIndex] ?? STATIONS[0];

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 border-b border-white/8 bg-[#07080b]/92 px-3 py-3 backdrop-blur-md md:border-b-0 md:bg-transparent md:bg-gradient-to-b md:from-[#07080b]/92 md:via-[#07080b]/55 md:to-transparent md:backdrop-blur-none sm:px-6 sm:py-4">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-2">
        {/* Identity & Live Telemetry */}
        <button
          type="button"
          onClick={() => onNavigate(0)}
          data-cursor="HOME"
          className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1016]/85 px-3 py-1.5 text-left backdrop-blur-md transition-colors hover:border-[#5eead4]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#5eead4]/35 bg-[#5eead4]/10 font-mono text-[10px] font-semibold text-[#5eead4]">
            {profile.initials}
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.12em] text-[#f4f5f7] uppercase sm:inline">
            {profile.name}
          </span>
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#f4f5f7] uppercase sm:hidden">
            {profile.initials}
          </span>
          <span className="hidden text-white/25 md:inline">|</span>
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[#a1a8b8] tabular-nums md:inline">
            {clock} IST
          </span>
          <span className="hidden text-white/25 lg:inline">·</span>
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[#5eead4] uppercase lg:inline">
            {currentStation.index} // {currentStation.label}
          </span>
        </button>

        {/* Status Pill & Optional CLI Terminal Trigger */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#0e1016]/80 px-3 py-1.5 backdrop-blur-md md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.1em] text-[#a1a8b8] uppercase">
              {profile.availability}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTerminal}
            data-cursor="CLI"
            aria-label="Open interactive DS/ML terminal"
            className="flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0e1016]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#a1a8b8] uppercase backdrop-blur-md transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#5eead4]" aria-hidden="true" />
            <span>CLI</span>
            <kbd className="hidden rounded border border-white/15 px-1 text-[9px] text-white/60 sm:inline">
              /
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
