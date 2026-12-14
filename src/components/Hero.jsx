import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion, useSpring } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import { hero, profile } from '../data/portfolio'
import { useFinePointer } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { Button } from './ui/Button'
import { MagneticButton } from './ui/MagneticButton'

const CELL_W = 96
const CELL_H = 36

/* ------------------------------------------------------------------ */
/* Cell field: a spreadsheet you can hover and drag-select (desktop).  */
/* ------------------------------------------------------------------ */
function CellField({ targetRef }) {
  const fieldRef = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const interactive = fine && !reduced
  const spring = { stiffness: 600, damping: 45, mass: 0.6 }
  const hx = useSpring(-CELL_W * 2, spring)
  const hy = useSpring(-CELL_H * 2, spring)
  const [hover, setHover] = useState(false)
  const [range, setRange] = useState(null) // { c1, r1, c2, r2 }
  const anchor = useRef(null)

  useEffect(() => {
    const target = targetRef.current
    if (!interactive || !target) return

    const cellAt = (e) => {
      const r = fieldRef.current.getBoundingClientRect()
      return { c: Math.floor((e.clientX - r.left) / CELL_W), r: Math.floor((e.clientY - r.top) / CELL_H) }
    }
    const onMove = (e) => {
      const { c, r } = cellAt(e)
      hx.set(c * CELL_W)
      hy.set(r * CELL_H)
      setHover(true)
      if (anchor.current) setRange({ c1: anchor.current.c, r1: anchor.current.r, c2: c, r2: r })
    }
    const onDown = (e) => {
      if (e.button !== 0 || e.target.closest('a, button, h1, input')) return
      e.preventDefault() // no text selection while dragging a range
      const cell = cellAt(e)
      anchor.current = cell
      setRange({ c1: cell.c, r1: cell.r, c2: cell.c, r2: cell.r })
    }
    const onUp = () => {
      anchor.current = null
    }
    const onLeave = () => setHover(false)

    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerdown', onDown)
    target.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerup', onUp)
    return () => {
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerdown', onDown)
      target.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerup', onUp)
    }
  }, [interactive, targetRef, hx, hy])

  const rect = range && {
    left: Math.min(range.c1, range.c2) * CELL_W,
    top: Math.min(range.r1, range.r2) * CELL_H,
    cols: Math.abs(range.c2 - range.c1) + 1,
    rows: Math.abs(range.r2 - range.r1) + 1,
  }

  return (
    <div
      ref={fieldRef}
      aria-hidden
      className="bg-cells absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_70%_35%,black_15%,transparent_75%)] dark:opacity-60"
    >
      {interactive && (
        <>
          {/* Crosshair bands */}
          <motion.div className="absolute inset-y-0 bg-accent-wash" style={{ x: hx, width: CELL_W, opacity: hover ? 1 : 0 }} />
          <motion.div className="absolute inset-x-0 bg-accent-wash" style={{ y: hy, height: CELL_H, opacity: hover ? 1 : 0 }} />
          {/* Active cell */}
          <motion.div
            className="absolute left-0 top-0 border-2 border-accent transition-opacity"
            style={{ x: hx, y: hy, width: CELL_W + 1, height: CELL_H + 1, opacity: hover ? 1 : 0 }}
          />
        </>
      )}
      <AnimatePresence>
        {rect && rect.cols * rect.rows > 1 && (
          <motion.div
            key="range"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute border-2 border-accent bg-accent/15"
            style={{ left: rect.left, top: rect.top, width: rect.cols * CELL_W + 1, height: rect.rows * CELL_H + 1 }}
          >
            <span className="absolute -bottom-1.5 -right-1.5 size-2.5 border-2 border-paper bg-accent" />
            <span className="absolute -bottom-8 right-0 whitespace-nowrap rounded-sm bg-accent px-2 py-0.5 font-mono text-xs text-accent-ink">
              {rect.rows} × {rect.cols} = {rect.rows * rect.cols} cells
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Name: letters arrive condensed and settle; each widens on hover.    */
/* ------------------------------------------------------------------ */
function ResizableWord({ word, delay, animate }) {
  return (
    <span className="block whitespace-nowrap">
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={animate ? { opacity: 0, y: '0.35em', fontVariationSettings: '"wdth" 62' } : false}
          animate={{ opacity: 1, y: 0, fontVariationSettings: '"wdth" 100' }}
          transition={{ delay: delay + i * 0.045, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ fontVariationSettings: '"wdth" 125', transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

function useTyping(text, enabled, speed = 24) {
  const [count, setCount] = useState(enabled ? 0 : text.length)
  useEffect(() => {
    if (!enabled) return
    let i = 0
    let timer
    const tick = () => {
      i += 1
      setCount(i)
      if (i < text.length) timer = setTimeout(tick, speed)
    }
    timer = setTimeout(tick, 350)
    return () => clearTimeout(timer)
  }, [text, enabled, speed])
  return { typed: text.slice(0, count), done: count >= text.length }
}

export function Hero() {
  const sectionRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollTo } = useSmoothScroll()
  const fine = useFinePointer()
  const { typed, done } = useTyping(hero.query, !reduced)
  const go = (id) => (e) => {
    e.preventDefault()
    scrollTo(id)
  }

  const resultRow = [
    { col: 'role', value: profile.role },
    { col: 'stack', value: profile.stack.join(', ') },
    { col: 'approach', value: profile.approach },
    { col: 'based_in', value: profile.location },
  ]

  return (
    <section ref={sectionRef} id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28">
      <CellField targetRef={sectionRef} />
      {fine && !reduced && (
        <motion.p
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2 }}
          className="pointer-events-none absolute bottom-8 right-8 hidden font-mono text-xs text-ink-soft xl:block"
        >
          Drag across the grid to select a range
        </motion.p>
      )}

      <div className="relative mx-auto w-full max-w-6xl px-gutter">
        {/* The query */}
        <p className="font-mono text-[0.8125rem] leading-6 text-ink-soft sm:text-sm" aria-label={hero.query}>
          <span aria-hidden>
            <span className="text-accent">postgres=#</span> {typed}
            <span className={clsx('ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent', done ? 'animate-caret' : '')} />
          </span>
        </p>

        {/* The result */}
        <h1 id="hero-title" className="mt-6 text-display font-black tracking-[-0.045em] text-ink" aria-label={profile.name}>
          <span aria-hidden>
            <ResizableWord word={profile.firstName} delay={reduced ? 0 : 1.9} animate={!reduced} />
            <ResizableWord word={profile.lastName} delay={reduced ? 0 : 2.15} animate={!reduced} />
          </span>
        </h1>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 2.6, duration: 0.6 }}
        >
          <p className="mt-8 max-w-[38ch] text-lede font-medium text-pretty">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton>
              <Button href="#work" onClick={go('work')}>
                {hero.ctaPrimary}
                <FiArrowDown aria-hidden />
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button href="#contact" onClick={go('contact')} variant="outline">
                {hero.ctaSecondary}
              </Button>
            </MagneticButton>
          </div>

          {/* Result set */}
          <div className="mt-14 max-w-4xl">
            <p className="mb-2 font-mono text-xs text-ink-soft">{hero.resultMeta}</p>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-rule bg-rule md:grid-cols-4">
              {resultRow.map((cell) => (
                <div key={cell.col} className="flex flex-col bg-sheet">
                  <dt className="border-b border-rule bg-paper/70 px-3 py-1.5 font-mono text-xs text-ink-soft">{cell.col}</dt>
                  <dd className="px-3 py-2.5 text-[0.9375rem] font-medium">{cell.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
