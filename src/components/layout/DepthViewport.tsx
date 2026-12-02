import { type ReactNode, useEffect, useRef } from 'react';
import { STATIONS } from '../../data/stations';
import { useIsDesktop } from '../../hooks/usePortfolioMedia';

interface DepthViewportProps {
  activeIndex: number;
  isModalOpen: boolean;
  onChangeStation: (nextIndex: number, source?: 'scroll' | 'nav') => void;
  renderStation: (index: number, isActive: boolean) => ReactNode;
}

export function DepthViewport({
  activeIndex,
  isModalOpen,
  onChangeStation,
  renderStation,
}: DepthViewportProps) {
  const isDesktop = useIsDesktop();
  const stationRefs = useRef<(HTMLElement | null)[]>([]);
  const activeIndexRef = useRef(activeIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Unified inertia-safe gesture state
  const lockUntilRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const prevAbsDeltaRef = useRef(0);
  const lastInnerScrollTimeRef = useRef(0);
  const gestureArmedRef = useRef(true);

  // Reset scroll position neatly at top when entering a station via navigation
  useEffect(() => {
    if (!isDesktop) return;
    const node = stationRefs.current[activeIndex];
    if (node) {
      node.scrollTop = 0;
    }
  }, [activeIndex, isDesktop]);

  // Desktop Z-depth wheel + touch + keyboard controller
  useEffect(() => {
    if (!isDesktop) return;

    const onWheel = (e: WheelEvent) => {
      if (isModalOpen) return;
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.3) return;

      const absY = Math.abs(e.deltaY);
      const now = performance.now();
      const gap = now - lastWheelTimeRef.current;

      // Re-arm gesture after clear pause or decisive fresh directional impulse
      if (gap > 165) {
        gestureArmedRef.current = true;
      } else if (
        now >= lockUntilRef.current &&
        absY > prevAbsDeltaRef.current * 1.5 + 14
      ) {
        gestureArmedRef.current = true;
      }

      lastWheelTimeRef.current = now;
      prevAbsDeltaRef.current = absY;

      if (absY < 8) return;

      const idx = activeIndexRef.current;
      const cur = stationRefs.current[idx];
      const dir = e.deltaY > 0 ? 1 : -1;

      if (cur) {
        const canScrollInner = cur.scrollHeight > cur.clientHeight + 3;
        const atTop = cur.scrollTop <= 2;
        const atBottom = cur.scrollTop + cur.clientHeight >= cur.scrollHeight - 2;

        if (canScrollInner && ((dir > 0 && !atBottom) || (dir < 0 && !atTop))) {
          lastInnerScrollTimeRef.current = now;
          return; // Allow native inner vertical scrolling inside tall station
        }

        // Brief dwell right after hitting inner scroll boundary
        if (canScrollInner && now - lastInnerScrollTimeRef.current < 360) {
          e.preventDefault();
          return;
        }
      }

      e.preventDefault();

      if (!gestureArmedRef.current || now < lockUntilRef.current) {
        return;
      }

      const nextIdx = Math.max(0, Math.min(STATIONS.length - 1, idx + dir));
      if (nextIdx !== idx) {
        gestureArmedRef.current = false;
        lockUntilRef.current = now + 720;
        onChangeStation(nextIdx, 'scroll');
      }
    };

    let touchStartY = 0;
    let touchIgnore = false;

    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input[type="range"], canvas')) {
        touchIgnore = true;
        return;
      }
      touchIgnore = false;
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchIgnore || isModalOpen) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartY;
      const dy = touchStartY - endY;
      if (Math.abs(dy) < 58) return;

      const now = performance.now();
      if (now < lockUntilRef.current) return;

      const idx = activeIndexRef.current;
      const cur = stationRefs.current[idx];
      const dir = dy > 0 ? 1 : -1;

      if (cur) {
        const canScrollInner = cur.scrollHeight > cur.clientHeight + 3;
        const atTop = cur.scrollTop <= 2;
        const atBottom = cur.scrollTop + cur.clientHeight >= cur.scrollHeight - 2;
        if (canScrollInner && ((dir > 0 && !atBottom) || (dir < 0 && !atTop))) return;
      }

      const nextIdx = Math.max(0, Math.min(STATIONS.length - 1, idx + dir));
      if (nextIdx !== idx) {
        lockUntilRef.current = now + 720;
        onChangeStation(nextIdx, 'scroll');
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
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

      const idx = activeIndexRef.current;
      if (e.key === 'PageDown') {
        e.preventDefault();
        if (idx < STATIONS.length - 1) onChangeStation(idx + 1, 'nav');
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        if (idx > 0) onChangeStation(idx - 1, 'nav');
      } else if (e.key === 'Home') {
        e.preventDefault();
        onChangeStation(0, 'nav');
      } else if (e.key === 'End') {
        e.preventDefault();
        onChangeStation(STATIONS.length - 1, 'nav');
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDesktop, isModalOpen, onChangeStation]);

  // Mobile (< 768px): Track active section cleanly via IntersectionObserver during native scroll
  useEffect(() => {
    if (isDesktop) return;

    const observer = new IntersectionObserver(
      (entries) => {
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
          onChangeStation(bestIdx, 'scroll');
        }
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0 }
    );

    stationRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isDesktop, onChangeStation]);

  return (
    <main id="depth-viewport" className="depth-viewport relative z-10">
      {STATIONS.map((station, idx) => {
        const isActive = idx === activeIndex;
        const depthState = isActive ? 'active' : idx < activeIndex ? 'ahead' : 'behind';
        const isInactiveDesktop = isDesktop && !isActive;

        return (
          <section
            key={station.id}
            id={station.id}
            ref={(el) => {
              stationRefs.current[idx] = el;
            }}
            data-station-index={idx}
            data-depth-state={depthState}
            aria-label={`${station.index} ${station.label}`}
            aria-hidden={isInactiveDesktop ? true : undefined}
            {...(isInactiveDesktop ? { inert: true } : {})}
            className="depth-station station-scroll"
          >
            <div className="station-frame">{renderStation(idx, isActive)}</div>
          </section>
        );
      })}
    </main>
  );
}
