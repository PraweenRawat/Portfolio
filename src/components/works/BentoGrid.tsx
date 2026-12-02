import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { ProjectStudy } from '../../types/portfolio';
import { GitHubIcon } from '../common/BrandIcons';
import { StatusPill } from './StripCarousel';
import { StudyPreviewVisual } from './StudyPreviewVisual';

interface BentoGridProps {
  studies: ProjectStudy[];
  onSelectStudy: (study: ProjectStudy) => void;
}

function shortDomainLabel(family: ProjectStudy['domainFamily']): string {
  if (family === 'ml-nlp') return 'ML & NLP';
  if (family === 'forecasting-tabular') return 'Tabular ML';
  return 'Data & BI';
}

export function BentoGrid({ studies, onSelectStudy }: BentoGridProps) {
  if (studies.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#161b22] p-8 text-center text-sm text-[#a2acbc]">
        No projects match this filter.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {studies.map((study) => (
        <article
          key={study.id}
          className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#161b22] p-5 transition-colors hover:border-white/20"
        >
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#a2acbc]">
                {study.index} · {shortDomainLabel(study.domainFamily)}
              </span>
              <StatusPill status={study.status} label={study.statusLabel} />
            </div>

            <button
              type="button"
              onClick={() => onSelectStudy(study)}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
            >
              <h3 className="font-heading text-lg font-semibold text-[#eef1f6] hover:text-[#2dd4bf]">
                {study.title}
              </h3>
            </button>

            <p className="mt-1 text-xs text-[#a2acbc]">{study.subtitle}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#c3cbd8]">{study.summary}</p>

            <div className="mt-4">
              <StudyPreviewVisual study={study} />
            </div>
          </div>

          <div className="mt-4 space-y-3 border-t border-white/8 pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/10 bg-[#12161d] px-2 py-0.5 font-mono text-[11px] text-[#a2acbc]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                {study.repoUrl && (
                  <a
                    href={study.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#a2acbc] hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#a2acbc] hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectStudy(study)}
                className="inline-flex items-center gap-1 font-mono text-xs text-[#2dd4bf] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
              >
                <span>Read Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
