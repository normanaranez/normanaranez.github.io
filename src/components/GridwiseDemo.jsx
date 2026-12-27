import { useEffect, useState } from 'react'
import clsx from 'clsx'
import { DataGrid, defaultTheme } from '@gridwise/react'
// The grid's stylesheet is imported in index.css inside a cascade layer (see the note there).
import { FiPause, FiPlay } from 'react-icons/fi'
import { useTheme } from '../hooks/useTheme'
import { useReducedMotion } from '../hooks/useReducedMotion'

/*
  Live demo of @gridwise/react, using the API from the README Quick start:
  columns (TanStack column defs + `meta`), data, getRowId, height, fitColumns, selectionMode, checkboxSelection.
  With fitColumns, each column's `size` acts as its share of the grid's width.
  Lazy-loaded so the grid and its stylesheet only download when the demo scrolls into view.
*/

const ROWS = 2000
const SECTORS = ['Data', 'Infra', 'Fintech', 'Retail', 'Health', 'Energy']

// Small deterministic PRNG so the table looks the same on every visit.
function mulberry32(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeRows() {
  const rand = mulberry32(42)
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return Array.from({ length: ROWS }, (_, i) => {
    const symbol = Array.from({ length: 3 + (i % 2) }, () => letters[Math.floor(rand() * 26)]).join('')
    const price = +(5 + rand() * 495).toFixed(2)
    return {
      id: String(i + 1),
      symbol,
      sector: SECTORS[Math.floor(rand() * SECTORS.length)],
      price,
      change: +((rand() - 0.5) * 8).toFixed(2),
      volume: Math.floor(rand() * 5_000_000),
    }
  })
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })

// Defined outside the component so they stay stable (as the README recommends).
// With fitColumns, `size` sets each column's share of the width and `minSize` stops
// columns shrinking past readable on phones (the grid scrolls sideways instead).
const columns = [
  { accessorKey: 'symbol', header: 'Symbol', size: 110, minSize: 90 },
  { accessorKey: 'sector', header: 'Sector', size: 120, minSize: 100, meta: { filterType: 'set' } },
  {
    accessorKey: 'price',
    header: 'Price',
    size: 120,
    minSize: 100,
    meta: { dataType: 'number', align: 'right', valueFormatter: (v) => money.format(v) },
  },
  {
    accessorKey: 'change',
    header: 'Change',
    size: 110,
    minSize: 100,
    meta: { dataType: 'number', align: 'right' },
    cell: (info) => {
      const v = info.getValue()
      return (
        <span className={clsx('font-mono tabular-nums', v >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400')}>
          {v >= 0 ? '+' : ''}
          {v.toFixed(2)}%
        </span>
      )
    },
  },
  {
    accessorKey: 'volume',
    header: 'Volume',
    size: 110,
    minSize: 90,
    meta: { dataType: 'number', align: 'right', valueFormatter: (v) => compact.format(v) },
  },
]

// Site palette mapped onto GridWise theme tokens.
const theme = {
  base: defaultTheme,
  light: {
    bg: '#ffffff',
    headerBg: '#edf0f4',
    headerText: '#10141c',
    text: '#10141c',
    textMuted: '#485061',
    border: '#cdd3dd',
    accent: '#2a44f0',
    accentText: '#ffffff',
    rowHover: 'rgba(42, 68, 240, 0.06)',
    rowSelected: 'rgba(42, 68, 240, 0.12)',
    radius: '2px',
    font: 'Archivo, ui-sans-serif, system-ui, sans-serif',
  },
  dark: {
    bg: '#192030',
    headerBg: '#121722',
    headerText: '#e8ecf4',
    text: '#e8ecf4',
    textMuted: '#a0a9bb',
    border: '#2d3548',
    accent: '#8a9dff',
    accentText: '#0d1120',
    rowHover: 'rgba(138, 157, 255, 0.08)',
    rowSelected: 'rgba(138, 157, 255, 0.16)',
    radius: '2px',
    font: 'Archivo, ui-sans-serif, system-ui, sans-serif',
  },
}

export default function GridwiseDemo() {
  const { theme: mode } = useTheme()
  const reduced = useReducedMotion()
  const [rows, setRows] = useState(makeRows)
  const [live, setLive] = useState(false)
  const [selected, setSelected] = useState(0)

  // "Live" mode: nudge 40 random prices every 400 ms, like the market demo on the docs site.
  useEffect(() => {
    if (!live) return
    const id = setInterval(() => {
      setRows((prev) => {
        const next = prev.slice()
        for (let k = 0; k < 40; k++) {
          const i = Math.floor(Math.random() * next.length)
          const r = next[i]
          const delta = (Math.random() - 0.5) * 0.6
          next[i] = { ...r, price: Math.max(1, +(r.price * (1 + delta / 100)).toFixed(2)), change: +(r.change + delta).toFixed(2) }
        }
        return next
      })
    }, 400)
    return () => clearInterval(id)
  }, [live])

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-ink-soft" aria-live="polite">
          {ROWS.toLocaleString()} rows{selected ? `, ${selected} selected` : ''}. Sort, filter, resize and select.
        </p>
        {!reduced && (
          <button
            type="button"
            onClick={() => setLive((l) => !l)}
            aria-pressed={live}
            className={clsx(
              'inline-flex min-h-11 items-center gap-2 rounded-sm border px-3 text-sm font-semibold transition-colors',
              live ? 'border-accent bg-accent text-accent-ink' : 'border-rule text-ink hover:border-accent hover:text-accent',
            )}
          >
            {live ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}
            {live ? 'Pause live prices' : 'Stream live prices'}
          </button>
        )}
      </div>
      <div className="overflow-hidden rounded-sm border border-rule">
        <DataGrid
          columns={columns}
          data={rows}
          getRowId={(row) => row.id}
          height={380}
          fitColumns
          selectionMode="multiple"
          checkboxSelection
          showToolbar
          theme={theme}
          colorMode={mode}
          onSelectionChange={(_, selectedRows) => setSelected(selectedRows.length)}
        />
      </div>
    </div>
  )
}
