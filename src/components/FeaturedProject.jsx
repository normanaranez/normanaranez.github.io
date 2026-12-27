import { lazy, Suspense, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import { motion, useInView } from 'framer-motion'
import { FiBookOpen, FiGithub, FiPackage } from 'react-icons/fi'
import { featuredProject as fp } from '../data/portfolio'
import { Button } from './ui/Button'
import { CopyButton } from './ui/CopyButton'
import { MagneticButton } from './ui/MagneticButton'
import { Tag } from './ui/Tag'

const CodeBlock = lazy(() => import('./ui/CodeBlock'))
const GridwiseDemo = lazy(() => import('./GridwiseDemo'))

function DemoSkeleton() {
  return (
    <div aria-hidden className="h-[436px] animate-pulse rounded-sm border border-rule bg-[repeating-linear-gradient(to_bottom,var(--sheet)_0_35px,var(--rule)_35px_36px)]" />
  )
}

/** Framework switcher (ARIA tabs pattern: arrow keys move between tabs). */
function FrameworkTabs({ active, onChange, idBase }) {
  const refs = useRef([])
  const onKeyDown = (e, i) => {
    const last = fp.packages.length - 1
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    onChange(next)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label="Framework" className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none]">
      {fp.packages.map((pkg, i) => (
        <button
          key={pkg.framework}
          ref={(el) => (refs.current[i] = el)}
          id={`${idBase}-tab-${i}`}
          type="button"
          role="tab"
          aria-selected={active === i}
          aria-controls={`${idBase}-panel`}
          tabIndex={active === i ? 0 : -1}
          onClick={() => onChange(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
          className={clsx(
            'relative inline-flex min-h-11 shrink-0 items-center rounded-sm px-4 text-[0.9375rem] font-semibold transition-colors',
            active === i ? 'text-accent-ink' : 'text-ink-soft hover:text-ink',
          )}
        >
          {active === i && <motion.span layoutId="framework-tab" className="absolute inset-0 rounded-sm bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
          <span className="relative">{pkg.framework}</span>
        </button>
      ))}
    </div>
  )
}

export function FeaturedProject() {
  const idBase = useId()
  const [active, setActive] = useState(0)
  const pkg = fp.packages[active]
  const demoRef = useRef(null)
  // Start loading the grid a little before it scrolls into view.
  const demoNear = useInView(demoRef, { once: true, margin: '400px 0px' })

  return (
    <motion.article
      aria-labelledby="gridwise-title"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-sm border-2 border-accent bg-sheet"
    >
      {/* Header strip */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-rule px-5 py-4 sm:px-8">
        <Tag tone="accent">
          <FiPackage aria-hidden /> {fp.type}
        </Tag>
        <Tag tone="outline">Open source</Tag>
        <ul className="flex flex-wrap gap-2" aria-label={`${pkg.packageName} badges`}>
          {pkg.badges.map((b) => (
            <li key={b.src}>
              <img src={b.src} alt={b.alt} height="20" loading="lazy" decoding="async" className="h-5 w-auto" />
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-10 p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
        {/* Story */}
        <div>
          <h3 id="gridwise-title" className="text-5xl font-black tracking-[-0.04em] wdth-expanded sm:text-6xl">
            {fp.name}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm" aria-label="Packages">
            {fp.packages.map((p, i) => (
              <li key={p.packageName} className={i === active ? 'text-accent' : 'text-ink-soft'}>
                {p.packageName}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lede text-pretty">{fp.summary}</p>
          <p className="mt-4 text-ink-soft text-pretty">
            <span className="font-semibold text-ink">Why it exists: </span>
            {fp.problem}
          </p>

          <ul className="mt-6 space-y-2.5">
            {fp.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-accent" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
            {fp.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </div>

        {/* Install + usage, per framework */}
        <div className="min-w-0">
          <FrameworkTabs active={active} onChange={setActive} idBase={idBase} />

          <div id={`${idBase}-panel`} role="tabpanel" aria-labelledby={`${idBase}-tab-${active}`} className="mt-3">
            <div className="flex items-center justify-between gap-2 rounded-sm border border-rule bg-paper pl-4 font-mono text-sm">
              <code className="overflow-x-auto whitespace-nowrap py-3">
                <span aria-hidden className="select-none text-accent">$ </span>
                {pkg.install}
              </code>
              <CopyButton key={`install-${active}`} text={pkg.install} label="Copy install command" />
            </div>

            <div className="mt-4 overflow-hidden rounded-sm border border-rule bg-paper">
              <div className="flex items-center justify-between border-b border-rule px-4 py-2">
                <span className="font-mono text-xs text-ink-soft">{pkg.file}</span>
                <CopyButton key={`code-${active}`} text={pkg.snippet} label="Copy code" className="-my-2 -mr-3" />
              </div>
              {/* Fixed height so switching frameworks doesn't shift the layout. */}
              <div className="h-[36rem] overflow-auto" data-lenis-prevent>
                <Suspense
                  fallback={
                    <pre className="p-4 font-mono text-[0.8125rem] leading-6 sm:p-5">
                      <code>{pkg.snippet}</code>
                    </pre>
                  }
                >
                  <CodeBlock code={pkg.snippet} language={pkg.language} />
                </Suspense>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton>
                <Button href={pkg.links.npm}>
                  <FiPackage aria-hidden /> View on npm
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button href={pkg.links.github} variant="outline">
                  <FiGithub aria-hidden /> GitHub
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button href={pkg.links.docs} variant="outline">
                  <FiBookOpen aria-hidden /> Docs & demo
                </Button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Live demo (React, since this site is a React app) */}
      <div ref={demoRef} className="border-t border-rule p-5 sm:p-8">
        <h4 className="mb-1 text-xl font-bold tracking-tight">Try it here</h4>
        <p className="mb-4 max-w-[60ch] text-ink-soft">
          This grid is the real <span className="font-mono text-sm text-ink">@gridwise/react</span> package, installed in this site with <span className="font-mono text-sm text-ink">fitColumns</span> on, so the columns fill the width. Click a header to sort, use the toolbar to filter, and tick rows to select them.
        </p>
        {demoNear ? (
          <Suspense fallback={<DemoSkeleton />}>
            <GridwiseDemo />
          </Suspense>
        ) : (
          <DemoSkeleton />
        )}
      </div>
    </motion.article>
  )
}
