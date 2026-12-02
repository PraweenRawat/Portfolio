import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Move3d, User } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useReducedMotion } from '../../hooks/usePortfolioMedia';
import type { HeroVisualMode } from '../../types/portfolio';
import { LiquidSegmentedControl } from '../common/LiquidSegmentedControl';

const HeroCanvas3D = lazy(() =>
  import('./HeroCanvas3D').then((m) => ({ default: m.HeroCanvas3D }))
);

interface HeroSectionProps {
  isActive: boolean;
  highWireframe: boolean;
  onNavigateStation: (index: number) => void;
}

const HERO_MODES: { value: HeroVisualMode; label: string; caption: string }[] = [
  {
    value: 'loss-surface',
    label: 'Loss Surface',
    caption: 'Non-convex manifold & gradient descent particles',
  },
  {
    value: 'vector-clusters',
    label: 'Vector Clusters',
    caption: '3D embedding topology with k-NN edges',
  },
  {
    value: 'attention-dag',
    label: 'Attention DAG',
    caption: 'Multi-layer latent attention signal flow',
  },
];

export function HeroSection({ isActive, highWireframe, onNavigateStation }: HeroSectionProps) {
  const { profile, rotatingFocusDisciplines } = portfolioData;
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<HeroVisualMode>('loss-surface');
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion || !isActive) return;
    const id = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % rotatingFocusDisciplines.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reducedMotion, isActive, rotatingFocusDisciplines.length]);

  const nameWords = profile.name.split(' ');
  const activeModeInfo = HERO_MODES.find((m) => m.value === mode) ?? HERO_MODES[0];

  return (
    <div className="relative min-h-[540px] overflow-hidden rounded-3xl border border-white/10 bg-[#090b10] shadow-[0_30px_80px_rgba(0,0,0,0.65)] md:min-h-[590px]">
      {/* Interactive 3D Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center font-mono text-[11px] tracking-[0.2em] text-[#5eead4]/60 uppercase">
              Initializing 3D Manifold...
            </div>
          }
        >
          <HeroCanvas3D
            mode={mode}
            isStationActive={isActive}
            highWireframe={highWireframe}
          />
        </Suspense>
      </div>

      {/* Left contrast scrim keeping name, intro, and CTAs crystal clear over 3D geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#07080b]/95 via-[#07080b]/78 to-[#07080b]/20 max-md:bg-gradient-to-b max-md:from-[#07080b]/92 max-md:via-[#07080b]/80 max-md:to-[#07080b]/45"
      />

      {/* Foreground Hero Editorial Content (pointer-events-none shell so 3D canvas stays orbitable across open stage) */}
      <div className="pointer-events-none relative z-20 flex min-h-[540px] flex-col justify-between p-6 sm:p-10 lg:p-12 md:min-h-[590px]">
        {/* Top Row: Eyebrow + Discipline Ticker */}
        <div className="flex flex-wrap items-center justify-between gap-3 select-none">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#5eead4]/30 bg-[#0e1016]/85 px-3 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a36]" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#5eead4] uppercase">
              00 // {profile.roleHeadline}
            </span>
          </div>

          <div className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#a1a8b8] uppercase sm:flex">
            <Move3d className="h-3.5 w-3.5 text-[#5eead4]" aria-hidden="true" />
            <span>Drag Canvas to Orbit</span>
          </div>
        </div>

        {/* Middle Hero Block: Masked Split-Word Name + Focus + Tagline + CTAs */}
        <div className="my-8 max-w-xl">
          <p className="pointer-events-auto mb-3 inline-block font-mono text-[11px] tracking-[0.14em] text-[#a1a8b8] uppercase">
            {profile.subRole}
          </p>

          {/* One-time Split-Word Masked Headline Reveal */}
          <h1 className="pointer-events-auto font-display text-4xl font-bold tracking-tight text-[#f4f5f7] sm:text-5xl lg:text-6xl">
            {nameWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="mr-[0.28em] inline-block overflow-hidden align-bottom whitespace-nowrap"
              >
                <motion.span
                  className="inline-block"
                  initial={reducedMotion ? false : { y: '108%', rotateX: -32, opacity: 0 }}
                  animate={{ y: '0%', rotateX: 0, opacity: 1 }}
                  transition={
                    reducedMotion
                      ? { duration: 0.01 }
                      : {
                          duration: 0.72,
                          delay: 0.12 + idx * 0.09,
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <div
            className="accent-rule mt-4 mb-4 h-px w-28 bg-gradient-to-r from-[#ff5a36] via-[#5eead4] to-transparent"
            aria-hidden="true"
          />

          <p className="pointer-events-auto mb-3 font-mono text-[11px] tracking-[0.12em] text-[#5eead4] uppercase">
            Focus // {rotatingFocusDisciplines[focusIdx]}
          </p>

          <p className="pointer-events-auto max-w-xl text-sm leading-relaxed text-[#c6ccd8] sm:text-base">
            {profile.tagline}
          </p>

          {/* Primary Actions with Clipped Roll-Link Swaps */}
          <div className="pointer-events-auto mt-7 inline-flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateStation(1)}
              data-cursor="STUDIES"
              className="roll-link inline-flex items-center gap-2.5 rounded-full bg-[#5eead4] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#07080b] uppercase shadow-[0_0_24px_rgba(94,234,212,0.25)] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
            >
              <span className="roll-mask">
                <span className="roll-track">
                  <span>Explore Studies</span>
                  <span>View Pipeline Work</span>
                </span>
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateStation(2)}
              data-cursor="ABOUT"
              className="roll-link inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-[#0e1016]/85 px-5 py-2.5 font-mono text-xs tracking-[0.08em] text-[#f4f5f7] uppercase backdrop-blur-md transition-colors hover:border-[#ff5a36]/60 hover:text-[#ff5a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
            >
              <User className="h-3.5 w-3.5 text-[#ff5a36]" aria-hidden="true" />
              <span className="roll-mask">
                <span className="roll-track">
                  <span>About &amp; Profile</span>
                  <span>MCA &amp; Skills</span>
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Mode Switcher Pill Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="pointer-events-auto">
            <LiquidSegmentedControl
              ariaLabel="Hero 3D visualization mode"
              value={mode}
              onChange={setMode}
              options={HERO_MODES.map((m) => ({ value: m.value, label: m.label }))}
              size="sm"
              tone="teal"
            />
          </div>

          <p className="select-none font-mono text-[10px] tracking-[0.08em] text-[#a1a8b8] uppercase">
            <span className="text-[#ff5a36]">MODE //</span> {activeModeInfo.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
