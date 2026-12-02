import { ArrowUpRight, FileCode2, Layers } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import type { ProjectStudy } from '../../types/portfolio';
import { StatusPill } from './StripCarousel';
import { StudyPreviewVisual } from './StudyPreviewVisual';

interface BentoGridProps {
  studies: ProjectStudy[];
  onSelectStudy: (study: ProjectStudy) => void;
}

export function BentoGrid({ studies, onSelectStudy }: BentoGridProps) {
  const { methodologyTile } = portfolioData;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      {studies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#0e1016] p-8 text-center md:col-span-12">
          <p className="font-mono text-xs tracking-[0.12em] text-[#5eead4] uppercase">
            No studies in this domain category yet
          </p>
          <p className="mt-2 text-sm text-[#a1a8b8]">
            Add a project with this <code className="rounded bg-white/8 px-1.5 py-0.5 text-[#5eead4]">domainFamily</code> in{' '}
            <code className="rounded bg-white/8 px-1.5 py-0.5 text-[#5eead4]">src/data/portfolioData.ts</code> or switch back to <strong className="text-[#f4f5f7]">All</strong>.
          </p>
        </div>
      ) : (
        studies.map((study, idx) => {
          const isSingle = studies.length === 1;
          const isOddLast = studies.length % 2 === 1 && idx === studies.length - 1;
          const pairRow = Math.floor(idx / 2);
          const isEvenInPair = idx % 2 === 0;
          const wideSpan = pairRow % 2 === 0 ? isEvenInPair : !isEvenInPair;
          const spanClass =
            isSingle || isOddLast
              ? 'md:col-span-12'
              : wideSpan
                ? 'md:col-span-7'
                : 'md:col-span-5';
          return (
            <article
              key={study.id}
              className={`${spanClass} group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0e1016] p-5 transition-colors hover:border-[#5eead4]/40`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.1em] text-[#a1a8b8] uppercase">
                    {study.index} //{' '}
                    {study.domainFamily === 'ml-nlp'
                      ? 'ML & NLP'
                      : study.domainFamily === 'forecasting-tabular'
                        ? 'Tabular ML'
                        : 'Data & BI'}
                  </span>
                  <div className="shrink-0">
                    <StatusPill status={study.status} label={study.statusLabel} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  data-cursor="OPEN STUDY"
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
                >
                  <div className="mb-4 h-40 overflow-hidden rounded-xl border border-white/10 transition-colors group-hover:border-[#5eead4]/35">
                    <StudyPreviewVisual study={study} />
                  </div>

                  <h3 className="font-heading text-lg font-semibold text-[#f4f5f7] transition-colors group-hover:text-[#5eead4]">
                    {study.title}
                  </h3>
                </button>

                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a8b8]">
                  {study.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {study.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-[#151822] px-2 py-0.5 font-mono text-[10px] text-[#a1a8b8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.08em] text-[#5eead4] uppercase hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
                >
                  <span>Read Sheet</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })
      )}

      {/* Methodology & Reproducibility Discipline Tile */}
      <aside className="flex flex-col justify-between rounded-2xl border border-[#5eead4]/25 bg-gradient-to-br from-[#0e1016] to-[#121923] p-5 md:col-span-7">
        <div>
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#5eead4] uppercase">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{methodologyTile.eyebrow}</span>
          </div>
          <h3 className="font-heading text-lg font-semibold text-[#f4f5f7]">
            {methodologyTile.title}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#c6ccd8]">
            {methodologyTile.principles.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5a36]" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.08em] text-[#a1a8b8] uppercase">
          Zero fabricated metrics · Verified outputs added per study
        </p>
      </aside>

      {/* Extensible Data Schema Note Tile */}
      <aside className="flex flex-col justify-between rounded-2xl border border-dashed border-white/18 bg-[#0b0d12] p-5 md:col-span-5">
        <div>
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#ff5a36] uppercase">
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RESERVED SLOT // EXTENSIBLE SCHEMA</span>
          </div>
          <h3 className="font-heading text-base font-semibold text-[#f4f5f7]">
            Add Verified Studies Without Touching UI
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#a1a8b8]">
            Append or edit project objects in{' '}
            <code className="rounded bg-white/8 px-1.5 py-0.5 text-[#5eead4]">
              src/data/portfolioData.ts
            </code>
            . Strip carousel, Bento grid, domain filters, and ?work= case-study drawers update automatically.
          </p>
        </div>
        <span className="mt-4 inline-block font-mono text-[10px] tracking-[0.1em] text-[#6c7486] uppercase">
          Status: Ready for Verified Content
        </span>
      </aside>
    </div>
  );
}
