import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';
import type { ProjectStudy } from '../../types/portfolio';
import { StatusPill } from './StripCarousel';
import { StudyPreviewVisual } from './StudyPreviewVisual';

interface CaseStudyDrawerProps {
  study: ProjectStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ study, onClose }: CaseStudyDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!study) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      const desktopTarget = closeBtnRef.current;
      const mobileTarget = mobileCloseBtnRef.current;
      if (desktopTarget && desktopTarget.offsetParent !== null) {
        desktopTarget.focus();
      } else {
        mobileTarget?.focus();
      }
    }, 80);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [study, onClose]);

  const fast = reducedMotion ? { duration: 0.01 } : undefined;

  return (
    <AnimatePresence>
      {study && (
        <div
          id="case-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-drawer-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-5 lg:p-8"
        >
          {/* Stage 1: Backdrop blur ramp */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fast ?? { duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040508]/82 backdrop-blur-md"
          />

          {/* Split Container: Dark Visual Telemetry Left + Warm Research Paper Right */}
          <div className="paper-scroll relative z-10 flex max-h-[92svh] w-full max-w-[1160px] flex-col overflow-y-auto rounded-2xl border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.85)] lg:grid lg:grid-cols-12 lg:overflow-hidden">
            {/* Stage 2: Dark Visual Telemetry Stage */}
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
              transition={fast ?? { duration: 0.36, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between border-b border-white/10 bg-[#090b10] p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#5eead4] uppercase">
                    STUDY {study.index} // TELEMETRY STAGE
                  </span>
                  <div className="flex items-center gap-2">
                    <StatusPill status={study.status} label={study.statusLabel} />
                    <button
                      ref={mobileCloseBtnRef}
                      type="button"
                      onClick={onClose}
                      aria-label="Close case study drawer"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0e1016] text-[#f4f5f7] transition-colors hover:border-[#5eead4]/45 hover:text-[#5eead4] lg:hidden"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="h-44 overflow-hidden rounded-xl border border-white/10 sm:h-52">
                  <StudyPreviewVisual study={study} />
                </div>

                {/* Pipeline Stages */}
                <div className="mt-5">
                  <h4 className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-[#a1a8b8] uppercase">
                    Pipeline Architecture
                  </h4>
                  <div className="space-y-2">
                    {study.pipeline.map((stepName, i) => (
                      <div
                        key={stepName}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#0e1016] px-3 py-2 font-mono text-xs text-[#f4f5f7]"
                      >
                        <span className="text-[#ff5a36]">0{i + 1}</span>
                        <span>{stepName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Repository & Live Demo Links */}
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                {study.repoUrl ? (
                  <a
                    href={study.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#5eead4]/40 bg-[#5eead4]/10 px-3.5 py-1.5 font-mono text-[11px] text-[#5eead4] uppercase hover:bg-[#5eead4] hover:text-[#07080b]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#151822] px-3 py-1.5 font-mono text-[10px] text-[#6c7486] uppercase">
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Repo Link Pending
                  </span>
                )}

                {study.liveUrl ? (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#ff5a36]/40 bg-[#ff5a36]/12 px-3.5 py-1.5 font-mono text-[11px] text-[#ff5a36] uppercase hover:bg-[#ff5a36] hover:text-[#07080b]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Artifact</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#151822] px-3 py-1.5 font-mono text-[10px] text-[#6c7486] uppercase">
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Demo Link Pending
                  </span>
                )}
              </div>
            </motion.div>

            {/* Stage 3 & 4: Warm Research Paper Whitepaper Sheet */}
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
              transition={fast ?? { duration: 0.36, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="paper-scroll relative flex-1 bg-[#f2efe9] p-6 text-[#111317] sm:p-8 lg:col-span-7 lg:overflow-y-auto"
            >
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#111317]/12 pb-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#4b505c] uppercase">
                    RESEARCH BRIEF // {study.domain}
                  </p>
                  <h2
                    id="case-drawer-title"
                    className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl"
                  >
                    {study.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#4b505c]">
                    {study.subtitle}
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#111317]/15 bg-white/70 text-[#111317] transition-colors hover:bg-[#111317] hover:text-[#f2efe9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111317] lg:inline-flex"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Dataset Scale & Headline Metric Strip */}
              <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#111317]/12 bg-white/60 p-3.5">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#4b505c] uppercase">
                    Dataset Scope
                  </span>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#111317]">
                    {study.datasetScale ??
                      (study.status === 'completed'
                        ? 'Relational / Runtime Input (Volume Not Specified)'
                        : '[Dataset Scale Pending Input]')}
                  </p>
                </div>
                <div className="rounded-xl border border-[#111317]/12 bg-white/60 p-3.5">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#4b505c] uppercase">
                    Verified Outcome
                  </span>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#b83717]">
                    {study.headlineMetric ??
                      (study.status === 'completed'
                        ? 'Qualitative / Functional Build (No Numeric Benchmark Reported)'
                        : '[Metric Pending Verification]')}
                  </p>
                </div>
              </div>

              {/* Staggered Whitepaper Sections */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={fast ?? { duration: 0.3, delay: 0.18 }}
                className="space-y-6 text-sm leading-relaxed text-[#22262e]"
              >
                {[
                  {
                    title: 'Problem Framing',
                    text: study.problemStatement,
                    dotColor: 'bg-[#111317]',
                  },
                  {
                    title: 'Dataset & Split Policy',
                    text: study.datasetNotes,
                    dotColor: 'bg-[#111317]',
                  },
                  {
                    title: 'Preprocessing & Cleaning',
                    items: study.preprocessingNotes,
                    dotColor: 'bg-[#111317]',
                  },
                  {
                    title: 'Exploratory Data Analysis',
                    items: study.edaNotes,
                    dotColor: 'bg-[#0d7c6d]',
                  },
                  {
                    title: 'Methodology & Baseline Discipline',
                    items: study.methodologyNotes,
                    dotColor: 'bg-[#111317]',
                  },
                  {
                    title: 'Validation & Metrics',
                    items: study.validationAndMetrics,
                    dotColor: 'bg-[#0d7c6d]',
                  },
                  {
                    title: 'Visualizations & Telemetry',
                    items: study.visualizationNotes,
                    dotColor: 'bg-[#111317]',
                  },
                  {
                    title: 'Key Findings',
                    items: study.findingsNotes,
                    dotColor: 'bg-[#0d7c6d]',
                  },
                  {
                    title: 'Limitations & Trade-Offs',
                    items: study.limitationsAndTradeoffs,
                    dotColor: 'bg-[#b83717]',
                  },
                ]
                  .filter((sec) => Boolean(sec.text) || (sec.items && sec.items.length > 0))
                  .map((sec, idx) => (
                    <section key={sec.title}>
                      <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#111317] uppercase">
                        {String(idx + 1).padStart(2, '0')}. {sec.title}
                      </h3>
                      {sec.text ? (
                        <p className="mt-1.5">{sec.text}</p>
                      ) : (
                        <ul className="mt-2 space-y-1.5">
                          {sec.items!.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${sec.dotColor}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
