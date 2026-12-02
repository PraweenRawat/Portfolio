import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string, defaultValue = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => {
      if (typeof window === 'undefined' || !window.matchMedia) return defaultValue;
      return window.matchMedia(query).matches;
    },
    () => defaultValue
  );
}

export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)', false);
}

export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 768px)', true);
}

export function useHasFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)', false);
}
