import { motion } from 'framer-motion'
import { whyHireMe } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'

export function WhyHireMe() {
  return (
    <section id="why" aria-labelledby="why-title" className="mx-auto max-w-6xl px-gutter py-section">
      <SectionHeading id="why-title" title="Why clients hire me" />
      <ul className="grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2">
        {whyHireMe.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ delay: i * 0.08 }}
            className="group bg-paper p-6 transition-colors hover:bg-sheet sm:p-8"
          >
            <h3 className="text-2xl font-extrabold tracking-tight transition-[font-variation-settings] duration-500 group-hover:wdth-expanded sm:text-3xl">
              {item.title}
            </h3>
            <p className="mt-2 text-ink-soft">{item.body}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
