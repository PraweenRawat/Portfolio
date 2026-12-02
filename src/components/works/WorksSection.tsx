import { useMemo, useState } from 'react';
import { LayoutGrid, Rows3 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useIsDesktop } from '../../hooks/usePortfolioMedia';
import type { DomainFamily, ProjectStudy } from '../../types/portfolio';
import { LiquidSegmentedControl } from '../common/LiquidSegmentedControl';
import { BentoGrid } from './BentoGrid';
import { StripCarousel } from './StripCarousel';

interface WorksSectionProps {
  isActive: boolean;
  onSelectStudy: (study: ProjectStudy) => void;
}

const DOMAIN_OPTIONS: { value: DomainFamily; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'ml-nlp', label: 'ML & NLP' },
  { value: 'forecasting-tabular', label: 'Forecasting / Tabular' },
  { value: 'data-eng-bi', label: 'Data Eng & BI' },
];

export function WorksSection({ isActive, onSelectStudy }: WorksSectionProps) {
  const isDesktop = useIsDesktop();
  const [domainFilter, setDomainFilter] = useState<DomainFamily>('all');
  const [manualViewMode, setManualViewMode] = useState<'strip' | 'grid' | null>(null);

  // Default to Grid View on mobile (< 768px) unless user explicitly toggles
  const viewMode = manualViewMode ?? (isDesktop ? 'strip' : 'grid');

  const filteredStudies = useMemo(() => {
    if (domainFilter === 'all') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.domainFamily === domainFilter);
  }, [domainFilter]);

  const toggleView = (next: 'strip' | 'grid') => {
    setManualViewMode(next);
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Section Header */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#5eead4] uppercase">
            01 // Models, Pipelines &amp; Studies
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#f4f5f7] sm:text-4xl">
            Research &amp; Pipeline Showcase
          </h2>
          <div
            className="accent-rule mt-2.5 h-px w-36 bg-gradient-to-r from-[#5eead4] via-[#ff5a36] to-transparent"
            style={{ filter: 'url(#divider-turbulence)' }}
            aria-hidden="true"
          />
        </div>

        {/* View Mode Switcher (Strip Carousel <-> Bento Grid) */}
        <div className="inline-flex self-start rounded-full border border-white/12 bg-[#0e1016] p-1 md:self-auto">
          <button
            type="button"
            onClick={() => toggleView('strip')}
            aria-pressed={viewMode === 'strip'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4] ${
              viewMode === 'strip'
                ? 'bg-[#5eead4] font-semibold text-[#07080b]'
                : 'text-[#a1a8b8] hover:text-[#f4f5f7]'
            }`}
          >
            <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Strip</span>
          </button>

          <button
            type="button"
            onClick={() => toggleView('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4] ${
              viewMode === 'grid'
                ? 'bg-[#5eead4] font-semibold text-[#07080b]'
                : 'text-[#a1a8b8] hover:text-[#f4f5f7]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Domain Filter Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LiquidSegmentedControl
          ariaLabel="Filter studies by domain"
          value={domainFilter}
          onChange={setDomainFilter}
          options={DOMAIN_OPTIONS}
          size="sm"
          tone="teal"
        />
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#a1a8b8] uppercase">
          Showing {filteredStudies.length} stud{filteredStudies.length === 1 ? 'y' : 'ies'}
        </span>
      </div>

      {/* Active View */}
      {viewMode === 'strip' ? (
        <StripCarousel
          key={domainFilter}
          studies={filteredStudies}
          onSelectStudy={onSelectStudy}
          isSectionActive={isActive}
        />
      ) : (
        <BentoGrid studies={filteredStudies} onSelectStudy={onSelectStudy} />
      )}
    </div>
  );
}
