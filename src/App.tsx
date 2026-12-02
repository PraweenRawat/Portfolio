import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { STATIONS } from './data/stations';
import { useReducedMotion } from './hooks/usePortfolioMedia';
import type { ProjectStudy } from './types/portfolio';
import { AboutSection } from './components/about/AboutSection';
import { ContactSection } from './components/contact/ContactSection';
import { HeroSection } from './components/hero/HeroSection';
import { TopChrome } from './components/layout/TopChrome';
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
  const reducedMotion = useReducedMotion();

  const didInitHashScrollRef = useRef(false);
  const suppressScrollUntilRef = useRef(0);
  const activeIndexRef = useRef(activeIndex);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const scrollToSection = useCallback(
    (idx: number, instant = false) => {
      const target = sectionRefs.current[idx] ?? document.getElementById(STATIONS[idx].id);
      if (!target) return;
      suppressScrollUntilRef.current = performance.now() + 700;
      target.scrollIntoView({ behavior: instant || reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion]
  );

  // Redirect legacy #lab deep links and jump to initial hash target on load
  useEffect(() => {
    if (didInitHashScrollRef.current) return;
    didInitHashScrollRef.current = true;

    if (window.location.hash === '#lab') {
      const url = new URL(window.location.href);
      url.hash = '#works';
      window.history.replaceState({ station: 'works' }, '', url.toString());
    }

    if (initial.stationIdx > 0) {
      requestAnimationFrame(() => scrollToSection(initial.stationIdx, true));
    }
  }, [initial.stationIdx, scrollToSection]);

  // Sync browser Back / Forward and hash changes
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
      if (!next.study) {
        scrollToSection(next.stationIdx);
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, [scrollToSection]);

  // Track visible section while scrolling cleanly across any viewport size
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!didInitHashScrollRef.current || performance.now() < suppressScrollUntilRef.current) {
          return;
        }
        let bestIdx = -1;
        let bestHeight = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRect.height > bestHeight) {
            const idxAttr = entry.target.getAttribute('data-station-index');
            if (idxAttr !== null) {
              bestHeight = entry.intersectionRect.height;
              bestIdx = Number(idxAttr);
            }
          }
        });
        if (bestIdx >= 0 && bestIdx !== activeIndexRef.current) {
          setActiveIndex(bestIdx);
          const url = new URL(window.location.href);
          url.hash = `#${STATIONS[bestIdx].id}`;
          if (window.location.hash !== url.hash) {
            window.history.replaceState({ station: STATIONS[bestIdx].id }, '', url.toString());
          }
        }
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigateStation = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(STATIONS.length - 1, nextIndex));
      const targetStation = STATIONS[clamped];

      setActiveIndex(clamped);
      const url = new URL(window.location.href);
      url.hash = `#${targetStation.id}`;
      if (window.location.hash !== url.hash) {
        window.history.pushState({ station: targetStation.id }, '', url.toString());
      }
      scrollToSection(clamped);
    },
    [scrollToSection]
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
    <div className="min-h-screen bg-[#0f1217] text-[#eef1f6]">
      <TopChrome activeIndex={activeIndex} onNavigate={handleNavigateStation} />

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <section
          id="hero"
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          data-station-index={0}
          className="scroll-mt-20 py-14 sm:py-20"
        >
          <HeroSection onNavigateStation={handleNavigateStation} />
        </section>

        <section
          id="works"
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          data-station-index={1}
          className="scroll-mt-20 border-t border-white/8 py-14 sm:py-20"
        >
          <WorksSection isActive={activeIndex === 1} onSelectStudy={handleOpenStudy} />
        </section>

        <section
          id="about"
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          data-station-index={2}
          className="scroll-mt-20 border-t border-white/8 py-14 sm:py-20"
        >
          <AboutSection />
        </section>

        <section
          id="contact"
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          data-station-index={3}
          className="scroll-mt-20 border-t border-white/8 py-14 sm:pb-16"
        >
          <ContactSection />
        </section>
      </main>

      <CaseStudyDrawer study={selectedStudy} onClose={handleCloseStudy} />
    </div>
  );
}

export default App;
