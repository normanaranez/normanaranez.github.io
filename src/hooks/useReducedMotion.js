import { useMediaQuery } from './useMediaQuery'

/**
 * True when the user asked for less motion, or when the device looks low-power
 * (Save-Data on, or 4 or fewer CPU cores on a touch device). Heavy effects check this.
 */
export function useReducedMotion() {
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  return prefersReduced
}

export function useLowPower() {
  const reduced = useReducedMotion()
  const coarse = useMediaQuery('(pointer: coarse)')
  if (typeof navigator === 'undefined') return reduced
  const saveData = navigator.connection?.saveData === true
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4
  return reduced || saveData || (coarse && fewCores)
}
