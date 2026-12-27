import { useEffect, useId, useMemo, useRef, useState } from 'react'
import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { FiBookOpen, FiCopy, FiCornerDownLeft, FiGithub, FiHash, FiMoon, FiPackage, FiSearch, FiTerminal } from 'react-icons/fi'
import { featuredProject, nav, profile } from '../data/portfolio'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { useTheme } from '../hooks/useTheme'

/** Ctrl/Cmd + K palette: jump to a section or run an action. Implements the ARIA combobox + listbox pattern. */
export function CommandPalette({ open, onClose, onOpenConsole }) {
  const { scrollTo, lenis } = useSmoothScroll()
  const { toggle } = useTheme()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef(null)
  const listId = useId()

  const commands = useMemo(
    () => [
      { id: 'top', group: 'Go to', label: 'Top', icon: FiHash, run: () => scrollTo('top') },
      ...nav.map((n) => ({ id: n.id, group: 'Go to', label: n.label, icon: FiHash, run: () => scrollTo(n.id) })),
      { id: 'theme', group: 'Actions', label: 'Toggle dark mode', icon: FiMoon, run: toggle },
      { id: 'email', group: 'Actions', label: 'Copy email address', icon: FiCopy, run: () => navigator.clipboard?.writeText(profile.email) },
      { id: 'console', group: 'Actions', label: 'Open query console', icon: FiTerminal, run: onOpenConsole },
      ...featuredProject.packages.map((p) => ({ id: `docs-${p.framework}`, group: 'Links', label: `GridWise for ${p.framework} docs`, icon: FiBookOpen, run: () => window.open(p.links.docs, '_blank', 'noopener') })),
      { id: 'npm', group: 'Links', label: 'GridWise packages on npm', icon: FiPackage, run: () => window.open('https://www.npmjs.com/org/gridwise', '_blank', 'noopener') },
      { id: 'github', group: 'Links', label: 'GitHub profile', icon: FiGithub, run: () => window.open('https://github.com/normanaranez', '_blank', 'noopener') },
    ],
    [scrollTo, toggle, onOpenConsole],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)) : commands
  }, [commands, query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setIndex(0)
    lenis.current?.stop()
    const t = setTimeout(() => inputRef.current?.focus(), 10)
    return () => {
      clearTimeout(t)
      lenis.current?.start()
    }
  }, [open, lenis])

  useEffect(() => {
    setIndex(0)
  }, [query])

  const run = (cmd) => {
    onClose()
    requestAnimationFrame(() => cmd.run())
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => (i + 1) % Math.max(results.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1))
    } else if (e.key === 'Enter' && results[index]) {
      e.preventDefault()
      run(results[index])
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  let lastGroup = null

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]">
          <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="relative w-full max-w-lg overflow-hidden rounded-sm border border-rule bg-sheet"
          >
            <div className="flex items-center gap-3 border-b border-rule px-4">
              <FiSearch aria-hidden className="shrink-0 text-ink-soft" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Jump to a section or run a command"
                className="min-h-14 w-full bg-transparent text-base text-ink placeholder:text-ink-soft focus-visible:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={results[index] ? `${listId}-${results[index].id}` : undefined}
                aria-autocomplete="list"
              />
              <kbd className="hidden shrink-0 rounded-sm border border-rule px-1.5 font-mono text-xs text-ink-soft sm:inline">Esc</kbd>
            </div>

            <ul id={listId} role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto py-2" data-lenis-prevent>
              {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-ink-soft">No commands match “{query}”.</li>}
              {results.map((cmd, i) => {
                const header = cmd.group !== lastGroup
                lastGroup = cmd.group
                const Icon = cmd.icon
                return (
                  <li key={cmd.id} role="presentation">
                    {header && <p className="px-4 pb-1 pt-3 text-xs font-semibold text-ink-soft" role="presentation">{cmd.group}</p>}
                    <div
                      id={`${listId}-${cmd.id}`}
                      role="option"
                      aria-selected={i === index}
                      onPointerMove={() => setIndex(i)}
                      onClick={() => run(cmd)}
                      className={clsx('mx-2 flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-3 text-[0.9375rem]', i === index ? 'bg-accent text-accent-ink' : 'text-ink')}
                    >
                      <Icon aria-hidden className="shrink-0 opacity-80" />
                      <span className="flex-1">{cmd.label}</span>
                      {i === index && <FiCornerDownLeft aria-hidden className="opacity-80" />}
                    </div>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
