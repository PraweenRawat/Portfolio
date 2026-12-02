import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { ProjectStudy } from '../../types/portfolio';
import { GitHubIcon } from '../common/BrandIcons';
import { StudyPreviewVisual } from './StudyPreviewVisual';

interface StripCarouselProps {
  studies: ProjectStudy[];
  onSelectStudy: (study: ProjectStudy) => void;
  isSectionActive: boolean;
}

export function StatusPill({ status, label }: { status: ProjectStudy['status']; label: string }) {
  const styles =
    status === 'completed'
      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
      : status === 'in-progress'
        ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
        : 'border-white/15 bg-white/5 text-[#a2acbc]';

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${styles}`}
    >
      {label}
    </span>
  );
}

export function StripCarousel({ studies, onSelectStudy, isSectionActive }: StripCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const safeIdx = Math.min(activeIdx, Math.max(0, studies.length - 1));
  const current = studies[safeIdx];

  const step = useCallback(
    (dir: -1 | 1) => {
      if (studies.length <= 1) return;
      setActiveIdx((prev) => (prev + dir + studies.length) % studies.length);
    },
    [studies.length]
  );

  useEffect(() => {
    if (!isSectionActive || studies.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSectionActive, studies.length, step]);

  if (!current) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#161b22] p-8 text-center text-sm text-[#a2acbc]">
        No projects match this filter.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <article className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="min-w-0 truncate font-mono text-xs text-[#a2acbc]">
            {current.index} · {current.domain}
          </span>
          <div className="shrink-0">
            <StatusPill status={current.status} label={current.statusLabel} />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectStudy(current)}
          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
        >
          <h3 className="font-heading text-xl font-semibold text-[#eef1f6] hover:text-[#2dd4bf] sm:text-2xl">
            {current.title}
          </h3>
        </button>

        <p className="mt-1 text-xs font-medium text-[#a2acbc]">{current.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#c3cbd8]">{current.summary}</p>

        <div className="mt-4">
          <StudyPreviewVisual study={current} />
        </div>

        {/* Workflow Steps */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {current.pipeline.map((stepName, i) => (
            <span
              key={stepName}
              className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#12161d] px-2 py-0.5 font-mono text-[11px] text-[#a2acbc]"
            >
              <span className="text-[#768193]">{i + 1}.</span>
              <span>{stepName}</span>
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {current.repoUrl && (
              <a
                href={current.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#a2acbc] hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}
            {current.liveUrl && (
              <a
                href={current.liveUrl}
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
            onClick={() => onSelectStudy(current)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1c222b] px-3.5 py-2 text-xs font-medium text-[#eef1f6] transition-colors hover:border-[#2dd4bf]/50 hover:text-[#2dd4bf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
          >
            <span>Read Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>

      {studies.length > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#161b22] text-[#a2acbc] transition-colors hover:border-white/25 hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#a2acbc] tabular-nums">
              {String(safeIdx + 1).padStart(2, '0')} / {String(studies.length).padStart(2, '0')}
            </span>
            <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Project slides">
              {studies.map((s, i) => {
                const isActive = i === safeIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View project ${s.index}: ${s.title}`}
                    onClick={() => setActiveIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      isActive ? 'w-5 bg-[#2dd4bf]' : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next project"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#161b22] text-[#a2acbc] transition-colors hover:border-white/25 hover:text-[#eef1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
