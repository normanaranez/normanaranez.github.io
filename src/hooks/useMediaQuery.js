import { useSyncExternalStore } from 'react'

/** Subscribe to a CSS media query. Returns false during SSR / before hydration. */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** True on devices with a mouse or trackpad (not touch-first). */
export function useFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}
