import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { FiCommand, FiMenu, FiX } from 'react-icons/fi'
import { nav, profile } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { ThemeToggle } from './ThemeToggle'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform ?? navigator.userAgent)

export function Navbar({ onOpenPalette }) {
  const active = useActiveSection(nav.map((n) => n.id))
  const { scrollTo, lenis } = useSmoothScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const menuButton = useRef(null)
  const firstLink = useRef(null)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

  // Mobile sheet: lock scroll, focus the first link, close on Escape.
  useEffect(() => {
    if (!open) return
    lenis.current?.stop()
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      lenis.current?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      menuButton.current?.focus()
    }
  }, [open, lenis])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    // Wait a tick so the sheet's scroll lock is released first.
    requestAnimationFrame(() => scrollTo(id))
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-sm bg-accent px-4 py-3 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>

      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300',
          scrolled ? 'border-b border-rule bg-paper/85 backdrop-blur-md' : 'border-b border-transparent',
        )}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-gutter">
          <a
            href="#top"
            onClick={go('top')}
            className="group inline-flex min-h-11 items-center gap-2 font-extrabold tracking-tight"
            aria-label={`${profile.name}, back to top`}
          >
            <span aria-hidden className="grid size-8 place-items-center rounded-sm bg-accent text-sm text-accent-ink wdth-expanded transition-transform group-hover:rotate-[-6deg]">
              NA
            </span>
            <span className="hidden text-[0.9375rem] sm:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={clsx(
                    'relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors',
                    active === item.id ? 'text-ink' : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {item.label}
                  {active === item.id && (
                    <motion.span layoutId="nav-active" className="absolute inset-x-3 bottom-2 h-0.5 bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden min-h-11 items-center gap-2 rounded-sm border border-rule px-3 text-sm text-ink-soft transition-colors hover:border-accent hover:text-accent md:inline-flex"
              aria-label="Open command palette"
              aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
            >
              <span>Jump to</span>
              <kbd className="inline-flex items-center gap-0.5 font-mono text-xs">
                {isMac ? <FiCommand aria-hidden /> : 'Ctrl'} K
              </kbd>
            </button>
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-accent-wash md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <FiMenu size={22} aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-[2px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="sheet"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-x-0 bottom-0 z-[90] rounded-t-xl border-t border-rule bg-sheet px-gutter pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 md:hidden"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => (info.offset.y > 100 || info.velocity.y > 500) && setOpen(false)}
            >
              <div aria-hidden className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-rule" />
              <div className="mb-2 flex items-center justify-between">
                <p className="font-mono text-sm text-ink-soft">Go to</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-full hover:bg-accent-wash"
                  aria-label="Close menu"
                >
                  <FiX size={22} aria-hidden />
                </button>
              </div>
              <ul className="divide-y divide-rule border-y border-rule">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      className={clsx(
                        'flex min-h-14 items-center justify-between text-3xl font-extrabold tracking-tight wdth-expanded',
                        active === item.id ? 'text-accent' : 'text-ink',
                      )}
                    >
                      {item.label}
                      {active === item.id && <span className="font-mono text-xs font-normal text-ink-soft">you are here</span>}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onOpenPalette()
                }}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-soft hover:text-accent"
              >
                <FiCommand aria-hidden /> Search commands
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
