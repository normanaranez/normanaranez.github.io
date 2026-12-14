import { createContext, useCallback, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

const ScrollContext = createContext({ scrollTo: () => {}, lenis: { current: null } })

/** Lenis smooth scrolling (off for reduced motion) plus a shared scrollTo(id). */
export function SmoothScrollProvider({ children }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenisRef.current = lenis
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const scrollTo = useCallback(
    (id) => {
      const target = id === 'top' ? 0 : document.getElementById(id)
      if (target === null) return
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72 })
      } else if (target === 0) {
        window.scrollTo({ top: 0 })
      } else {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
      }
      // Move focus for keyboard and screen-reader users.
      if (target !== 0) {
        target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      }
      history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
    },
    [reduced],
  )

  return <ScrollContext.Provider value={{ scrollTo, lenis: lenisRef }}>{children}</ScrollContext.Provider>
}

export function useSmoothScroll() {
  return useContext(ScrollContext)
}
