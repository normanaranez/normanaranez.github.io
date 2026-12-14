import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { Button } from './ui/Button'
import { Tag } from './ui/Tag'

const steps = [
  { key: 'problem', label: 'Problem' },
  { key: 'solution', label: 'Solution' },
  { key: 'result', label: 'Result' },
]

/** Case study dialog: Problem → Solution → Result. Lazy-loaded; mounted inside AnimatePresence by App. */
export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const { lenis } = useSmoothScroll()

  useEffect(() => {
    const previouslyFocused = document.activeElement
    lenis.current?.stop()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // Keep Tab inside the dialog.
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll('a[href], button:not([disabled])')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis.current?.start()
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [onClose, lenis])

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        data-lenis-prevent
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-xl border border-rule bg-sheet sm:rounded-sm"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rule bg-sheet/95 px-5 py-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-sm text-ink-soft">
              {project.category}, {project.year}
            </p>
            <h2 id="project-modal-title" className="text-3xl font-black tracking-tight wdth-expanded sm:text-4xl">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-accent-wash hover:text-accent"
            aria-label="Close case study"
          >
            <FiX size={22} aria-hidden />
          </button>
        </div>

        <div className="px-5 py-6 sm:px-8">
          <p className="text-lede text-pretty">{project.blurb}</p>

          {/* Problem → Solution → Result is a real sequence, so it is numbered. */}
          <ol className="relative mt-8 space-y-8 border-l-2 border-rule pl-6">
            {steps.map((s, i) => (
              <motion.li key={s.key} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="relative">
                <span aria-hidden className="absolute -left-[calc(1.5rem+7px)] top-1 grid size-3 place-items-center bg-accent" />
                <h3 className="font-mono text-sm text-accent">
                  {i + 1}. {s.label}
                </h3>
                <p className="mt-1.5 text-pretty">{project[s.key]}</p>
              </motion.li>
            ))}
          </ol>

          <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Tech">
            {project.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.repo && (
              <Button href={project.repo}>
                <FiGithub aria-hidden /> View code
              </Button>
            )}
            {project.live && (
              <Button href={project.live} variant="outline">
                <FiExternalLink aria-hidden /> Live site
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
