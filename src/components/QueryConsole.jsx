import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { about, experience, featuredProject, profile, projects, skills } from '../data/portfolio'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { useTheme } from '../hooks/useTheme'

/*
  Easter egg: a fake psql console, unlocked with the Konami code (↑↑↓↓←→←→BA)
  or "Open query console" in the command palette. Lazy-loaded.
*/

function table(rows, cols) {
  const widths = cols.map((c) => Math.max(c.length, ...rows.map((r) => String(r[c] ?? '').length)))
  const line = (vals) => ' ' + vals.map((v, i) => String(v).padEnd(widths[i])).join(' | ')
  return [line(cols), '-' + widths.map((w) => '-'.repeat(w)).join('-+-') + '-', ...rows.map((r) => line(cols.map((c) => r[c] ?? ''))), `(${rows.length} row${rows.length === 1 ? '' : 's'})`].join('\n')
}

const HELP = `Commands:
  \\dt                         list tables
  SELECT * FROM skills;       or projects, experience, stats
  SELECT * FROM skills WHERE category = 'Backend';
  whoami                      who wrote this
  theme                       toggle dark mode
  goto <section>              about, skills, work, experience, contact
  clear                       clear the screen
  \\q  or  exit                close the console`

export default function QueryConsole({ onClose }) {
  const { toggle } = useTheme()
  const { scrollTo, lenis } = useSmoothScroll()
  const [lines, setLines] = useState([`psql (16.4) - ${profile.handle} portfolio\nType "help" for help.`])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [cursor, setCursor] = useState(-1)
  const inputRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    lenis.current?.stop()
    inputRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis.current?.start()
    }
  }, [onClose, lenis])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [lines])

  const exec = (raw) => {
    const cmd = raw.trim()
    const lower = cmd.toLowerCase().replace(/;$/, '')
    if (!cmd) return ''
    if (lower === 'help' || lower === '\\?') return HELP
    if (lower === '\\q' || lower === 'exit' || lower === 'quit') {
      onClose()
      return ''
    }
    if (lower === 'clear') return null
    if (lower === 'whoami') return `${profile.name}: ${profile.role.toLowerCase()}, database-first. Hi!`
    if (lower === 'theme') {
      toggle()
      return 'Theme toggled.'
    }
    if (lower === '\\dt' || lower === 'show tables') {
      return table(
        [
          { name: 'skills', rows: skills.length },
          { name: 'projects', rows: projects.length + 1 },
          { name: 'experience', rows: experience.length },
          { name: 'stats', rows: about.stats.length },
        ],
        ['name', 'rows'],
      )
    }
    const go = lower.match(/^goto\s+(\w+)/)
    if (go) {
      onClose()
      requestAnimationFrame(() => scrollTo(go[1]))
      return ''
    }
    const sel = lower.match(/^select \* from (\w+)(?: where category = '([^']+)')?$/)
    if (sel) {
      const [, tbl, where] = sel
      if (tbl === 'skills') {
        const rows = skills.filter((s) => !where || s.category.toLowerCase() === where)
        return table(rows, ['name', 'category'])
      }
      if (tbl === 'projects') {
        const rows = [{ title: featuredProject.name, category: 'Open source', year: 2026 }, ...projects].filter((p) => !where || p.category.toLowerCase() === where)
        return table(rows, ['title', 'category', 'year'])
      }
      if (tbl === 'experience') return table(experience, ['period', 'role', 'org'])
      if (tbl === 'stats') return table(about.stats, ['label', 'value'])
      return `ERROR:  relation "${tbl}" does not exist`
    }
    if (lower.startsWith('drop') || lower.startsWith('delete') || lower.startsWith('truncate')) return 'ERROR:  permission denied. Nice try.'
    return `ERROR:  syntax error at or near "${cmd.split(/\s+/)[0]}"\nHINT:  type "help"`
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const out = exec(input)
    if (out === null) setLines([])
    else setLines((l) => [...l, `postgres=# ${input}`, ...(out ? [out] : [])])
    if (input.trim()) setHistory((h) => [input, ...h])
    setCursor(-1)
    setInput('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const next = Math.min(cursor + 1, history.length - 1)
      setCursor(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = cursor - 1
      setCursor(next)
      setInput(next >= 0 ? history[next] : '')
    }
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Query console"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      className="fixed inset-x-3 bottom-3 z-[96] mx-auto max-w-3xl overflow-hidden rounded-sm border border-accent bg-[#0d1120] text-[#d7def0] sm:inset-x-6 sm:bottom-6"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-1">
        <p className="font-mono text-xs text-[#a5b2d6]">psql: {profile.handle}</p>
        <button type="button" onClick={onClose} aria-label="Close console" className="inline-flex size-11 items-center justify-center text-[#a5b2d6] hover:text-white">
          <FiX aria-hidden />
        </button>
      </div>
      <div className="h-[50svh] overflow-y-auto p-4 font-mono text-[0.8125rem] leading-6" data-lenis-prevent aria-live="polite">
        {lines.map((l, i) => (
          <pre key={i} className="whitespace-pre-wrap break-words">
            {l}
          </pre>
        ))}
        <form onSubmit={onSubmit} className="flex gap-2">
          <label htmlFor="console-input" className="shrink-0 text-[#8a9dff]">
            postgres=#
          </label>
          <input
            id="console-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            className="w-full bg-transparent text-base text-white caret-[#8a9dff] focus-visible:outline-none sm:text-[0.8125rem]"
          />
        </form>
        <div ref={endRef} />
      </div>
    </motion.div>
  )
}
