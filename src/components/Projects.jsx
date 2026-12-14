import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { projectCategories, projects } from '../data/portfolio'
import { FeaturedProject } from './FeaturedProject'
import { ProjectCard } from './ProjectCard'
import { SectionHeading } from './ui/SectionHeading'

export function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-gutter py-section">
      <SectionHeading
        id="work-title"
        title="Selected work"
        // REWRITTEN: new intro for the projects section.
        intro="An open-source data grid I publish on npm."  // TODO: extend once you add more projects
      />

      <FeaturedProject />

      {projects.length > 0 && (
        <>
      <div className="mt-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">More projects</h3>
        <div role="group" aria-label="Filter projects" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={clsx(
                'relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm border px-4 text-[0.9375rem] font-semibold transition-colors',
                filter === c ? 'border-accent text-accent-ink' : 'border-rule text-ink-soft hover:border-ink-soft hover:text-ink',
              )}
            >
              {filter === c && <motion.span layoutId="project-chip" className="absolute inset-0 rounded-[1px] bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="relative">{c}</span>
              <span className="relative font-mono text-xs opacity-80">{count(c)}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={onOpenProject} />
          ))}
        </AnimatePresence>
      </motion.div>
        </>
      )}
    </section>
  )
}
