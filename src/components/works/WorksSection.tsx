import { useMemo, useState } from 'react';
import { LayoutGrid, Rows3 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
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
  { value: 'forecasting-tabular', label: 'Forecasting / Tabular' },
  { value: 'data-eng-bi', label: 'Data Eng & BI' },
  { value: 'ml-nlp', label: 'ML & NLP' },
];

export function WorksSection({ isActive, onSelectStudy }: WorksSectionProps) {
  const [domainFilter, setDomainFilter] = useState<DomainFamily>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');

  const filteredStudies = useMemo(() => {
    if (domainFilter === 'all') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.domainFamily === domainFilter);
  }, [domainFilter]);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#eef1f6] sm:text-3xl">
            Projects
          </h2>
          <p className="mt-1.5 text-sm text-[#a2acbc]">
            Notebooks, dashboards, and full-stack applications built using Pandas, Scikit-learn, SQL, Power BI, FastAPI, and Django.
          </p>
        </div>

        <div className="inline-flex self-start rounded-lg border border-white/10 bg-[#161b22] p-1 sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf] ${
              viewMode === 'grid'
                ? 'bg-[#26303d] text-[#eef1f6]'
                : 'text-[#a2acbc] hover:text-[#eef1f6]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('carousel')}
            aria-pressed={viewMode === 'carousel'}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf] ${
              viewMode === 'carousel'
                ? 'bg-[#26303d] text-[#eef1f6]'
                : 'text-[#a2acbc] hover:text-[#eef1f6]'
            }`}
          >
            <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Carousel</span>
          </button>
        </div>
      </div>

      {/* Category Filter + Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LiquidSegmentedControl
          ariaLabel="Filter projects by category"
          value={domainFilter}
          onChange={setDomainFilter}
          options={DOMAIN_OPTIONS}
        />
        <span className="font-mono text-xs text-[#a2acbc]">
          Showing {filteredStudies.length} project{filteredStudies.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Active View */}
      {viewMode === 'carousel' ? (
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
