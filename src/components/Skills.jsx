import { useId, useMemo, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { FiSearch, FiX } from 'react-icons/fi'
import { featuredProject, projects, skillCategories, skills } from '../data/portfolio'
import { SectionHeading } from './ui/SectionHeading'

const projectNames = Object.fromEntries([[featuredProject.id, featuredProject.name], ...projects.map((p) => [p.id, p.title])])

/** Skills as a filterable result set: category chips, a quick filter, and links to the projects that use each skill. */
export function Skills({ onOpenProject }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const inputId = useId()

  const counts = useMemo(
    () => Object.fromEntries(skillCategories.map((c) => [c, skills.filter((s) => s.category === c).length])),
    [],
  )

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return skills.filter(
      (s) =>
        (category === 'All' || s.category === category) &&
        (!q || s.name.toLowerCase().includes(q) || s.projects.some((id) => projectNames[id]?.toLowerCase().includes(q))),
    )
  }, [category, query])

  const chips = ['All', ...skillCategories]

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-rule bg-sheet">
      <div className="mx-auto max-w-6xl px-gutter py-section">
        <SectionHeading
          id="skills-title"
          title="Core skills"
          // REWRITTEN: new intro line for the skills section.
          intro="The tools I reach for, grouped the way I think about a system: data first, then the services and screens on top."
        />

        {/* Controls */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={clsx(
                  'relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm border px-4 text-[0.9375rem] font-semibold transition-colors',
                  category === c ? 'border-accent text-accent-ink' : 'border-rule text-ink-soft hover:border-ink-soft hover:text-ink',
                )}
              >
                {category === c && (
                  <motion.span layoutId="skill-chip" className="absolute inset-0 -z-0 rounded-[1px] bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{c}</span>
                <span className="relative font-mono text-xs opacity-80">{c === 'All' ? skills.length : counts[c]}</span>
              </button>
            ))}
          </div>

          <div className="relative lg:w-72">
            <label htmlFor={inputId} className="sr-only">
              Filter skills
            </label>
            <FiSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
            <input
              id={inputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter, e.g. postgres"
              className="min-h-11 w-full rounded-sm border border-rule bg-paper pl-9 pr-10 text-base text-ink placeholder:text-ink-soft focus-visible:border-accent focus-visible:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear filter"
                className="absolute right-0 top-0 inline-flex size-11 items-center justify-center text-ink-soft hover:text-accent"
              >
                <FiX aria-hidden />
              </button>
            )}
          </div>
        </div>

        {/* Result set */}
        <div className="mt-6 overflow-hidden rounded-sm border border-rule">
          <div aria-hidden className="hidden grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] border-b border-rule bg-paper px-4 py-2 font-mono text-xs text-ink-soft md:grid">
            <span>skill</span>
            <span>category</span>
            <span>used_in</span>
          </div>

          <ul aria-live="polite" aria-label={`${rows.length} skills`}>
            <AnimatePresence initial={false} mode="popLayout">
              {rows.map((s) => {
                const linked = s.projects.filter((id) => projectNames[id])
                return (
                  <motion.li
                    layout
                    key={s.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2 border-b border-rule px-4 py-3 last:border-b-0 hover:bg-accent-wash md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] md:items-center md:py-3.5"
                  >
                    <span className="font-semibold">{s.name}</span>
                    <span className="text-right text-sm text-ink-soft md:text-left">{s.category}</span>
                    <span className={clsx('col-span-2 flex-wrap gap-1.5 md:col-span-1', linked.length ? 'flex' : 'hidden md:flex')}>
                      {linked.length === 0 && (
                        <span className="text-sm text-ink-soft" aria-label="No linked project">
                          —
                        </span>
                      )}
                      {linked.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onOpenProject(id)}
                          className="inline-flex min-h-11 items-center rounded-sm border border-rule px-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent md:min-h-8 md:px-2"
                        >
                          {projectNames[id]}
                        </button>
                      ))}
                    </span>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>

          {rows.length === 0 && (
            <div className="px-4 py-10 text-center">
              <p className="font-mono text-sm text-ink-soft">0 rows. Nothing matches “{query}”.</p>
              <button type="button" onClick={() => { setQuery(''); setCategory('All') }} className="mt-3 min-h-11 font-semibold text-accent underline-offset-4 hover:underline">
                Clear filters
              </button>
            </div>
          )}
        </div>
        <p className="mt-3 font-mono text-xs text-ink-soft">
          {rows.length} of {skills.length} rows
        </p>
      </div>
    </section>
  )
}
