import { useSyncExternalStore } from 'react';

// Keep in sync with the bottom-bar @media rule in src/index.css.
export const BOTTOM_BAR_QUERY = '(hover: none) and (pointer: coarse), (max-width: 860px)';
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function useMediaQuery(query) {
  return useSyncExternalStore(
    notify => {
      const list = window.matchMedia(query);
      list.addEventListener('change', notify);
      return () => list.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
