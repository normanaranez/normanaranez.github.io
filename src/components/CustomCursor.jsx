import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * A cell-selection square that trails the native cursor and grows into a highlighted
 * cell over links and buttons. Desktop only; the native cursor stays visible.
 */
export function CustomCursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!fine || reduced) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHovering(Boolean(e.target.closest?.('a, button, [role="button"], input, textarea, select, [data-cursor]')))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [fine, reduced, x, y])

  if (!fine || reduced) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] border-2 border-accent"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: hovering ? 44 : 18,
        height: hovering ? 44 : 18,
        opacity: visible ? 1 : 0,
        backgroundColor: hovering ? 'var(--accent-wash)' : 'rgba(0,0,0,0)',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    />
  )
}
