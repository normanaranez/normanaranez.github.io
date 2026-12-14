import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { education, experience } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { Tag } from './ui/Tag'

export function Experience() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-rule bg-sheet">
      <div className="mx-auto max-w-6xl px-gutter py-section">
        <SectionHeading id="experience-title" title="Experience" />

        <div ref={listRef} className="relative">
          {/* Track + progress line drawn as you scroll */}
          <div aria-hidden className="absolute bottom-0 left-[5px] top-0 w-0.5 bg-rule md:left-[calc(25%+5px)]" />
          <motion.div aria-hidden style={{ scaleY }} className="absolute bottom-0 left-[5px] top-0 w-0.5 origin-top bg-accent md:left-[calc(25%+5px)]" />

          <ol className="space-y-12">
            {experience.map((job, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.5 }}
                className="relative grid gap-2 pl-8 md:grid-cols-[25%_1fr] md:gap-0 md:pl-0"
              >
                <span aria-hidden className="absolute left-0 top-1.5 size-3 border-2 border-accent bg-sheet md:left-[25%]" />
                <p className="font-mono text-sm text-ink-soft md:pr-8 md:pt-0.5 md:text-right">{job.period}</p>
                <div className="md:pl-10">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                    {job.role} <span className="font-medium text-ink-soft">at {job.org}</span>
                  </h3>
                  {(job.type || job.location) && (
                    <p className="mt-1 text-sm text-ink-soft">{[job.type, job.location].filter(Boolean).join(', ')}</p>
                  )}
                  <p className="mt-3 max-w-[60ch] text-pretty">{job.body}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                    {job.todo && (
                      <li>
                        <Tag tone="todo">placeholder: edit in portfolio.js</Tag>
                      </li>
                    )}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {education.length > 0 && (
          <div className="mt-20 grid gap-6 md:grid-cols-[25%_1fr] md:gap-0">
            <h3 className="text-2xl font-extrabold tracking-tight md:pr-8 md:text-right">Education</h3>
            <ul className="space-y-8 md:pl-10">
              {education.map((ed) => (
                <li key={ed.school}>
                  <p className="font-mono text-sm text-ink-soft">{ed.period}</p>
                  <p className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{ed.school}</p>
                  <p className="mt-1 text-ink-soft">{ed.degree}</p>
                  {ed.body && <p className="mt-3 max-w-[60ch] text-pretty">{ed.body}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
