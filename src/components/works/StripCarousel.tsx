import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';
import type { ProjectStudy } from '../../types/portfolio';
import { StudyPreviewVisual } from './StudyPreviewVisual';

interface StripCarouselProps {
  studies: ProjectStudy[];
  onSelectStudy: (study: ProjectStudy) => void;
  isSectionActive: boolean;
}

export function StatusPill({ status, label }: { status: ProjectStudy['status']; label: string }) {
  const styles =
    status === 'completed'
      ? 'border-[#34d399]/35 bg-[#34d399]/10 text-[#34d399]'
      : status === 'in-progress'
        ? 'border-[#ff5a36]/40 bg-[#ff5a36]/12 text-[#ff5a36]'
        : 'border-[#5eead4]/30 bg-[#5eead4]/10 text-[#5eead4]';

  const dot =
    status === 'completed'
      ? 'bg-[#34d399]'
      : status === 'in-progress'
        ? 'bg-[#ff5a36]'
        : 'bg-[#5eead4]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </span>
  );
}

export function StripCarousel({ studies, onSelectStudy, isSectionActive }: StripCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [wipeDir, setWipeDir] = useState<'ltr' | 'rtl'>('ltr');
  const [wipeTick, setWipeTick] = useState(0);
  const reducedMotion = useReducedMotion();

  const safeIdx = Math.min(activeIdx, Math.max(0, studies.length - 1));
  const current = studies[safeIdx];
  const prevStudy = studies.length >= 3 ? studies[(safeIdx - 1 + studies.length) % studies.length] : null;
  const nextStudy = studies.length > 1 ? studies[(safeIdx + 1) % studies.length] : null;

  const step = useCallback(
    (dir: -1 | 1) => {
      if (studies.length <= 1) return;
      setWipeDir(dir > 0 ? 'ltr' : 'rtl');
      setWipeTick((t) => t + 1);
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
      <div className="rounded-2xl border border-white/10 bg-[#0e1016] p-8 text-center font-mono text-xs text-[#a1a8b8]">
        No studies match this domain filter yet.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* 3D Perspective Carousel Row */}
      <div
        className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12"
        style={{ perspective: '1200px' }}
      >
        {/* Left Recessed Neighbor */}
        <div className="hidden lg:col-span-3 lg:block">
          {prevStudy && prevStudy.id !== current.id ? (
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={`Previous study: ${prevStudy.title}`}
              className="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0e1016]/75 p-4 text-left opacity-60 transition-all duration-300 hover:border-[#5eead4]/35 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
              style={{ transform: 'scale(0.93) rotateY(4deg)' }}
            >
              <div className="mb-3 h-28 overflow-hidden rounded-xl border border-white/8">
                <StudyPreviewVisual study={prevStudy} compact />
              </div>
              <p className="font-mono text-[10px] tracking-[0.12em] text-[#5eead4] uppercase">
                {prevStudy.index} // PREV
              </p>
              <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-[#f4f5f7] group-hover:text-[#5eead4]">
                {prevStudy.title}
              </h3>
            </button>
          ) : (
            studies.length === 2 && (
              <div
                className="rounded-2xl border border-dashed border-white/12 bg-[#0b0d12]/70 p-4 opacity-60"
                style={{ transform: 'scale(0.93) rotateY(4deg)' }}
              >
                <div className="mb-3 flex h-28 items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#07090e] font-mono text-[10px] tracking-[0.12em] text-[#6c7486] uppercase">
                  Slot 03 // Extensible
                </div>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#6c7486] uppercase">
                  03 // UPCOMING
                </p>
                <p className="mt-1 text-xs text-[#a1a8b8]">
                  Add next ML or forecasting study in portfolioData.ts
                </p>
              </div>
            )
          )}
        </div>

        {/* Center Featured Viewfinder Card */}
        <div className="lg:col-span-6">
          <div
            key={`${current.id}-${wipeTick}`}
            className={`relative rounded-2xl border border-white/15 bg-[#0e1016] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
              !reducedMotion && wipeTick > 0
                ? wipeDir === 'ltr'
                  ? 'wipe-ltr'
                  : 'wipe-rtl'
                : ''
            }`}
          >
            {/* + Viewfinder Corner Reticles */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 font-mono text-xs text-[#5eead4]">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -top-2 -right-2 font-mono text-xs text-[#5eead4]">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs text-[#5eead4]">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs text-[#5eead4]">+</span>

            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="min-w-0 truncate font-mono text-[11px] tracking-[0.12em] text-[#a1a8b8] uppercase">
                STUDY {current.index} // {current.domain}
              </span>
              <div className="shrink-0">
                <StatusPill status={current.status} label={current.statusLabel} />
              </div>
            </div>

            <div
              onClick={() => onSelectStudy(current)}
              data-cursor="OPEN STUDY"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStudy(current);
                }
              }}
              className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
            >
              <div className="mb-2.5 h-32 overflow-hidden rounded-xl border border-white/10 transition-colors group-hover:border-[#5eead4]/40 sm:h-36">
                <StudyPreviewVisual study={current} />
              </div>

              <h3 className="font-heading text-xl font-semibold text-[#f4f5f7] transition-colors group-hover:text-[#5eead4]">
                {current.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-[#a1a8b8]">
                {current.subtitle}
              </p>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#c6ccd8]">
                {current.summary}
              </p>
            </div>

            {/* Pipeline Steps + Open CTA */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {current.pipeline.map((stepName, i) => (
                <span
                  key={stepName}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#151822] px-2 py-0.5 font-mono text-[10px] text-[#a1a8b8]"
                >
                  <span className="text-[#5eead4]">0{i + 1}</span>
                  {stepName}
                </span>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2.5">
              <span className="font-mono text-[10px] tracking-[0.1em] text-[#ff5a36] uppercase">
                {current.headlineMetric ??
                  (current.status === 'completed'
                    ? 'Functional Deliverable (No Metric Claimed)'
                    : 'Metric Pending Verification')}
              </span>

              <button
                type="button"
                onClick={() => onSelectStudy(current)}
                data-cursor="INSPECT"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#5eead4]/45 bg-[#5eead4]/12 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#5eead4] uppercase transition-colors hover:bg-[#5eead4] hover:text-[#07080b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
              >
                <span>Open Paper Sheet</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Recessed Neighbor */}
        <div className="hidden lg:col-span-3 lg:block">
          {nextStudy && nextStudy.id !== current.id && (
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={`Next study: ${nextStudy.title}`}
              className="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0e1016]/75 p-4 text-left opacity-60 transition-all duration-300 hover:border-[#5eead4]/35 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
              style={{ transform: 'scale(0.93) rotateY(-4deg)' }}
            >
              <div className="mb-3 h-28 overflow-hidden rounded-xl border border-white/8">
                <StudyPreviewVisual study={nextStudy} compact />
              </div>
              <p className="font-mono text-[10px] tracking-[0.12em] text-[#ff5a36] uppercase">
                {nextStudy.index} // NEXT
              </p>
              <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-[#f4f5f7] group-hover:text-[#5eead4]">
                {nextStudy.title}
              </h3>
            </button>
          )}
        </div>
      </div>

      {/* Strip Stepper Controls */}
      {studies.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0e1016] text-[#a1a8b8] transition-colors hover:border-[#5eead4]/50 hover:text-[#5eead4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.14em] text-[#a1a8b8] tabular-nums">
              <span className="text-[#5eead4]">{String(safeIdx + 1).padStart(2, '0')}</span> /{' '}
              {String(studies.length).padStart(2, '0')}
            </span>
            {studies.length > 1 && (
              <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Study slides">
                {studies.map((s, i) => {
                  const isActive = i === safeIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View study ${s.index}: ${s.title}`}
                      onClick={() => setActiveIdx(i)}
                      className={`h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-5 bg-[#5eead4]'
                          : 'w-1.5 bg-white/20 hover:bg-white/45'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0e1016] text-[#a1a8b8] transition-colors hover:border-[#5eead4]/50 hover:text-[#5eead4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
