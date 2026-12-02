import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { useIsDesktop } from './hooks/usePortfolioMedia';
import type { ProjectStudy } from './types/portfolio';
import { AboutSection } from './components/about/AboutSection';
import { ContactSection } from './components/contact/ContactSection';
import { HeroSection } from './components/hero/HeroSection';
import { DepthBackgroundCanvas } from './components/layout/DepthBackgroundCanvas';
import { DepthRail } from './components/layout/DepthRail';
import { DepthViewport } from './components/layout/DepthViewport';
import { EdgeRailLeft } from './components/layout/EdgeRailLeft';
import { EntryCurtain } from './components/layout/EntryCurtain';
import { FloatingDock } from './components/layout/FloatingDock';
import { SpringCursor } from './components/layout/SpringCursor';
import { SvgFilters } from './components/layout/SvgFilters';
import { TerminalOverlay } from './components/layout/TerminalOverlay';
import { TopChrome } from './components/layout/TopChrome';
import { STATIONS } from './data/stations';
import { CaseStudyDrawer } from './components/works/CaseStudyDrawer';
import { WorksSection } from './components/works/WorksSection';

function getInitialLocationState(): { stationIdx: number; study: ProjectStudy | null } {
  if (typeof window === 'undefined') return { stationIdx: 0, study: null };

  const params = new URLSearchParams(window.location.search);
  const workId = params.get('work');
  const foundStudy = workId
    ? portfolioData.projects.find((p) => p.id === workId) ?? null
    : null;

  const rawHash = window.location.hash.replace('#', '');
  const normalizedHash = rawHash === 'lab' ? 'works' : rawHash;
  const hashIdx = STATIONS.findIndex((s) => s.id === normalizedHash);

  if (foundStudy) {
    return { stationIdx: hashIdx >= 0 ? hashIdx : 1, study: foundStudy };
  }
  return { stationIdx: hashIdx >= 0 ? hashIdx : 0, study: null };
}

export function App() {
  const initial = getInitialLocationState();
  const [activeIndex, setActiveIndex] = useState<number>(initial.stationIdx);
  const [selectedStudy, setSelectedStudy] = useState<ProjectStudy | null>(initial.study);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [showFps, setShowFps] = useState(false);
  const [fpsValue, setFpsValue] = useState(60);
  const [highWireframe, setHighWireframe] = useState(false);
  const [stationPulseKey, setStationPulseKey] = useState(0);
  const isDesktop = useIsDesktop();
  const didInitHashScrollRef = useRef(false);
  const suppressScrollUntilRef = useRef<number>(0);

  // Lightweight FPS sampler only active when toggled on
  useEffect(() => {
    if (!showFps) return;
    let frames = 0;
    let lastSample = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frames += 1;
      if (now - lastSample >= 500) {
        setFpsValue(Math.round((frames * 1000) / (now - lastSample)));
        frames = 0;
        lastSample = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [showFps]);

  // Global '/' shortcut to open/close CLI terminal cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      setIsTerminalOpen((open) => !open);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Redirect legacy #lab URLs to #works and honor initial hash scroll on mobile
  useEffect(() => {
    if (didInitHashScrollRef.current) return;
    didInitHashScrollRef.current = true;

    if (window.location.hash === '#lab') {
      const url = new URL(window.location.href);
      url.hash = '#works';
      window.history.replaceState({ station: 'works' }, '', url.toString());
    }

    if (!isDesktop && initial.stationIdx > 0) {
      suppressScrollUntilRef.current = performance.now() + 800;
      const target = document.getElementById(STATIONS[initial.stationIdx].id);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }));
      }
    }
  }, [isDesktop, initial.stationIdx]);

  // Sync browser Back / Forward (popstate) and hashchange
  useEffect(() => {
    const syncFromUrl = () => {
      if (window.location.hash === '#lab') {
        const url = new URL(window.location.href);
        url.hash = '#works';
        window.history.replaceState({ station: 'works' }, '', url.toString());
      }
      const next = getInitialLocationState();
      setSelectedStudy(next.study);
      setActiveIndex(next.stationIdx);

      if (!isDesktop && !next.study) {
        suppressScrollUntilRef.current = performance.now() + 800;
        const target = document.getElementById(STATIONS[next.stationIdx].id);
        target?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, [isDesktop]);

  const handleNavigateStation = useCallback(
    (nextIndex: number, source: 'scroll' | 'nav' = 'nav') => {
      if (source === 'scroll' && performance.now() < suppressScrollUntilRef.current) {
        return;
      }

      const clamped = Math.max(0, Math.min(STATIONS.length - 1, nextIndex));
      const targetStation = STATIONS[clamped];

      if (source === 'nav') {
        suppressScrollUntilRef.current = performance.now() + 800;
      }

      setActiveIndex(clamped);
      setStationPulseKey((k) => k + 1);

      const url = new URL(window.location.href);
      url.hash = `#${targetStation.id}`;

      if (source === 'nav') {
        if (window.location.hash !== `#${targetStation.id}`) {
          window.history.pushState({ station: targetStation.id }, '', url.toString());
        }
        if (!isDesktop) {
          document.getElementById(targetStation.id)?.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Update hash silently during scroll tracking without spamming history
        if (window.location.hash !== `#${targetStation.id}`) {
          window.history.replaceState({ station: targetStation.id }, '', url.toString());
        }
      }
    },
    [isDesktop]
  );

  const handleOpenStudy = useCallback((study: ProjectStudy) => {
    setSelectedStudy(study);
    setActiveIndex(1);
    const url = new URL(window.location.href);
    url.searchParams.set('work', study.id);
    url.hash = '#works';
    window.history.pushState({ work: study.id }, '', url.toString());
  }, []);

  const handleCloseStudy = useCallback(() => {
    setSelectedStudy(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('work');
    if (!url.hash) url.hash = '#works';
    window.history.pushState({ station: 'works' }, '', url.toString());
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07080b] text-[#f4f5f7]">
      <SvgFilters stationPulseKey={stationPulseKey} />
      <EntryCurtain />
      <DepthBackgroundCanvas activeIndex={activeIndex} />
      <div className="film-grain" aria-hidden="true" />
      <SpringCursor />

      <TopChrome
        activeIndex={activeIndex}
        onNavigate={(idx) => handleNavigateStation(idx, 'nav')}
        onToggleTerminal={() => setIsTerminalOpen((o) => !o)}
      />

      <EdgeRailLeft
        showFps={showFps}
        onToggleFps={() => setShowFps((f) => !f)}
        fpsValue={fpsValue}
      />

      <DepthRail
        activeIndex={activeIndex}
        onNavigate={(idx) => handleNavigateStation(idx, 'nav')}
      />

      <DepthViewport
        activeIndex={activeIndex}
        isModalOpen={Boolean(selectedStudy) || isTerminalOpen}
        onChangeStation={handleNavigateStation}
        renderStation={(idx, isActive) => {
          if (idx === 0) {
            return (
              <HeroSection
                isActive={isActive}
                highWireframe={highWireframe}
                onNavigateStation={(nextIdx) => handleNavigateStation(nextIdx, 'nav')}
              />
            );
          }
          if (idx === 1) {
            return <WorksSection isActive={isActive} onSelectStudy={handleOpenStudy} />;
          }
          if (idx === 2) {
            return <AboutSection />;
          }
          return (
            <ContactSection
              isActive={isActive}
              onOpenTerminal={() => setIsTerminalOpen(true)}
            />
          );
        }}
      />

      <FloatingDock
        activeIndex={activeIndex}
        onNavigate={(idx) => handleNavigateStation(idx, 'nav')}
      />

      <CaseStudyDrawer study={selectedStudy} onClose={handleCloseStudy} />

      <TerminalOverlay
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onNavigateStation={(idx) => handleNavigateStation(idx, 'nav')}
        onOpenStudy={handleOpenStudy}
        onToggleFps={() => setShowFps((f) => !f)}
        onToggleWireframe={() => setHighWireframe((w) => !w)}
        activeIndex={activeIndex}
      />
    </div>
  );
}

export default App;
