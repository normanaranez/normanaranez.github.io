import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { about, profile } from '../data/portfolio'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './ui/SectionHeading'

const nf = new Intl.NumberFormat('en-US')

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? value : 0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, value, {
      duration: value > 100 ? 1.8 : 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduced, value])

  return (
    <span ref={ref} className="tabular-nums">
      {nf.format(display)}
      {suffix}
    </span>
  )
}

/** Photo framed as a selected cell: hovering drags the fill handle out and brings the colour in. */
function Portrait() {
  return (
    <figure className="group relative mx-auto w-full max-w-sm self-start md:mx-0" data-cursor>
      <div className="relative aspect-[4/5] overflow-visible">
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          width="800"
          height="831"
          loading="lazy"
          decoding="async"
          className="size-full rounded-sm object-cover object-[55%_50%] grayscale transition-[filter,transform] duration-700 ease-out-quint group-hover:grayscale-0 motion-safe:group-hover:scale-[1.02]"
        />
        <span aria-hidden className="pointer-events-none absolute -inset-2 border-2 border-accent transition-[inset] duration-500 ease-out-quint group-hover:-inset-4" />
        <span aria-hidden className="absolute -bottom-3.5 -right-3.5 size-3.5 border-2 border-paper bg-accent transition-transform duration-500 ease-out-quint group-hover:translate-x-2 group-hover:translate-y-2" />
      </div>
      <figcaption className="mt-6 font-mono text-xs text-ink-soft">
        {profile.name.toLowerCase().replace(' ', '_')}.webp
      </figcaption>
    </figure>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-gutter py-section">
      <SectionHeading id="about-title" title={about.heading} />

      <div className="grid gap-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 lg:gap-24">
        <Portrait />

        <div>
          <div className="space-y-5 text-pretty">
            {about.story.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-lede font-semibold' : 'max-w-[62ch] text-ink-soft'}>
                {p}
              </p>
            ))}
          </div>

          <h3 className="mt-12 text-xl font-bold tracking-tight">What I do best</h3>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {about.whatIDoBest.map((item) => (
              <li key={item} className="flex gap-4 py-3.5">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.dl
        className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-rule bg-rule lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-10% 0px' }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      >
        {about.stats.map((s) => (
          <motion.div
            key={s.label}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="flex flex-col-reverse justify-end gap-2 bg-sheet p-5 sm:p-7"
          >
            <dt className="text-sm text-ink-soft text-pretty">{s.label}</dt>
            <dd className="text-3xl font-black tracking-tight sm:text-5xl sm:wdth-expanded">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  )
}
