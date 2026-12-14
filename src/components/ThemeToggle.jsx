import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

/** Sun/moon toggle: the moon's "bite" slides in and the rays retract. */
export function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  const spring = { type: 'spring', stiffness: 300, damping: 24 }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
      className={`inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-wash hover:text-accent ${className}`}
    >
      <motion.svg width="22" height="22" viewBox="0 0 24 24" aria-hidden animate={{ rotate: dark ? 40 : 90 }} transition={spring}>
        <mask id="moon-mask">
          <rect width="24" height="24" fill="white" />
          <motion.circle r="9" fill="black" initial={false} animate={{ cx: dark ? 17 : 30, cy: dark ? 6 : 0 }} transition={spring} />
        </mask>
        <motion.circle cx="12" cy="12" fill="currentColor" mask="url(#moon-mask)" initial={false} animate={{ r: dark ? 9 : 5 }} transition={spring} />
        <motion.g stroke="currentColor" strokeWidth="2" strokeLinecap="round" initial={false} animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.5 : 1 }} style={{ originX: '12px', originY: '12px' }} transition={spring}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="2.5" x2="12" y2="4.5" transform={`rotate(${a} 12 12)`} />
          ))}
        </motion.g>
      </motion.svg>
    </button>
  )
}
