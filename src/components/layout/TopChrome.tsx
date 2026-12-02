import { portfolioData } from '../../data/portfolioData';
import { STATIONS } from '../../data/stations';

interface TopChromeProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export function TopChrome({ activeIndex, onNavigate }: TopChromeProps) {
  const { profile } = portfolioData;

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0f1217]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(0);
          }}
          className="font-heading text-sm font-semibold tracking-tight text-[#eef1f6] hover:text-[#2dd4bf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf] sm:text-base"
        >
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">Praween Rawat</span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          {STATIONS.map((station, idx) => {
            const isActive = idx === activeIndex;
            return (
              <a
                key={station.id}
                href={`#${station.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(idx);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf] sm:px-3 sm:text-sm ${
                  isActive
                    ? 'bg-[#1c222b] text-[#eef1f6]'
                    : 'text-[#a2acbc] hover:bg-white/5 hover:text-[#eef1f6]'
                }`}
              >
                {station.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
