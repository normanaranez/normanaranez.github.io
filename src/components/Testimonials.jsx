import { testimonials } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'

/** Hidden until real quotes are added to `testimonials` in src/data/portfolio.js. */
export function Testimonials() {
  if (!testimonials.length) return null
  const loop = [...testimonials, ...testimonials] // duplicated for a seamless marquee

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-section">
      <div className="mx-auto max-w-6xl px-gutter">
        <SectionHeading id="testimonials-title" title="Kind words" />
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max gap-4 motion-safe:animate-marquee group-hover:[animation-play-state:paused] motion-reduce:flex-wrap motion-reduce:px-gutter">
          {loop.map((t, i) => (
            <li key={i} aria-hidden={i >= testimonials.length} className="w-[min(85vw,26rem)] shrink-0 rounded-sm border border-rule bg-sheet p-6">
              <blockquote className="text-lede text-pretty">“{t.quote}”</blockquote>
              <p className="mt-4 font-semibold">{t.name}</p>
              <p className="text-sm text-ink-soft">{t.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
