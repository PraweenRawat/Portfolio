import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';
import type { ProjectStudy } from '../../types/portfolio';
import { StatusPill } from './StripCarousel';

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
    }, 60);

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

  const fadeTransition = reducedMotion ? { duration: 0.01 } : { duration: 0.18 };

  return (
    <AnimatePresence>
      {study && (
        <div
          id="case-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-drawer-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 lg:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fadeTransition}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={fadeTransition}
            className="paper-scroll relative z-10 flex max-h-[92svh] w-full max-w-[1100px] flex-col overflow-y-auto rounded-xl border border-white/15 shadow-2xl lg:grid lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Left Sidebar: Technical Overview & Links */}
            <div className="flex flex-col justify-between border-b border-white/10 bg-[#12161d] p-5 sm:p-6 lg:col-span-4 lg:border-r lg:border-b-0">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#a2acbc]">Project {study.index}</span>
                  <div className="flex items-center gap-2">
                    <StatusPill status={study.status} label={study.statusLabel} />
                    <button
                      ref={mobileCloseBtnRef}
                      type="button"
                      onClick={onClose}
                      aria-label="Close project details"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#161b22] text-[#eef1f6] hover:border-white/30 lg:hidden"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {study.coverImage && (
                  <div className="mb-5 overflow-hidden rounded-lg border border-white/10">
                    <img
                      src={study.coverImage}
                      alt={`${study.title} preview`}
                      className="h-44 w-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h4 className="mb-2 font-mono text-[11px] tracking-wider text-[#a2acbc] uppercase">
                    Workflow Steps
                  </h4>
                  <div className="space-y-1.5">
                    {study.pipeline.map((stepName, i) => (
                      <div
                        key={stepName}
                        className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-[#161b22] px-3 py-2 font-mono text-xs text-[#eef1f6]"
                      >
                        <span className="text-[#768193]">0{i + 1}</span>
                        <span>{stepName}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <h4 className="mb-2 font-mono text-[11px] tracking-wider text-[#a2acbc] uppercase">
                    Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-[#161b22] px-2 py-0.5 font-mono text-[11px] text-[#c3cbd8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                {study.repoUrl ? (
                  <a
                    href={study.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/15 bg-[#161b22] px-3.5 py-2 font-mono text-xs text-[#eef1f6] transition-colors hover:border-[#2dd4bf]/50 hover:text-[#2dd4bf]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <GitHubIcon className="h-3.5 w-3.5" />
                      View GitHub Repository
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="font-mono text-[11px] text-[#768193]">
                    GitHub repository link not added yet.
                  </p>
                )}

                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-lg border border-[#2dd4bf]/40 bg-[#2dd4bf]/10 px-3.5 py-2 font-mono text-xs text-[#2dd4bf] transition-colors hover:bg-[#2dd4bf] hover:text-[#0f1217]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Live Deployment
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Main Sheet: Clean Readable Paper Document */}
            <div className="paper-scroll relative flex-1 bg-[#f6f4ef] p-6 text-[#181a1f] sm:p-8 lg:col-span-8 lg:overflow-y-auto">
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#181a1f]/12 pb-5">
                <div>
                  <p className="font-mono text-[11px] text-[#525866]">{study.domain}</p>
                  <h2
                    id="case-drawer-title"
                    className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#181a1f] sm:text-3xl"
                  >
                    {study.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#525866]">{study.subtitle}</p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#181a1f]/15 bg-white text-[#181a1f] transition-colors hover:bg-[#181a1f] hover:text-[#f6f4ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181a1f] lg:inline-flex"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Dataset & Reported Result */}
              <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[#181a1f]/12 bg-white p-3.5">
                  <span className="font-mono text-[10px] tracking-wider text-[#525866] uppercase">
                    Dataset / Scope
                  </span>
                  <p className="mt-1 font-mono text-xs font-medium text-[#181a1f]">
                    {study.datasetScale ?? 'Runtime or uploaded user inputs'}
                  </p>
                </div>
                <div className="rounded-lg border border-[#181a1f]/12 bg-white p-3.5">
                  <span className="font-mono text-[10px] tracking-wider text-[#525866] uppercase">
                    Observed Output
                  </span>
                  <p className="mt-1 font-mono text-xs font-medium text-[#0f6d61]">
                    {study.headlineMetric ?? 'Functional build (no numeric benchmark reported)'}
                  </p>
                </div>
              </div>

              {/* Dynamic Numbered Sections */}
              <div className="space-y-5 text-sm leading-relaxed text-[#252830]">
                {[
                  { title: 'Problem', text: study.problemStatement },
                  { title: 'Dataset & Split', text: study.datasetNotes },
                  { title: 'Preprocessing', items: study.preprocessingNotes },
                  { title: 'Exploratory Analysis', items: study.edaNotes },
                  { title: 'Approach', items: study.methodologyNotes },
                  { title: 'Evaluation & Results', items: study.validationAndMetrics },
                  { title: 'Visualizations', items: study.visualizationNotes },
                  { title: 'Key Findings', items: study.findingsNotes },
                  { title: 'Limitations', items: study.limitationsAndTradeoffs },
                ]
                  .filter((sec) => Boolean(sec.text) || (sec.items && sec.items.length > 0))
                  .map((sec, idx) => (
                    <section key={sec.title}>
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-[#181a1f] uppercase">
                        {String(idx + 1).padStart(2, '0')}. {sec.title}
                      </h3>
                      {sec.text ? (
                        <p className="mt-1.5">{sec.text}</p>
                      ) : (
                        <ul className="mt-2 list-disc space-y-1.5 pl-5">
                          {sec.items!.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
