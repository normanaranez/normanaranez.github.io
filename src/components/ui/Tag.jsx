import clsx from 'clsx'

const tones = {
  neutral: 'border-rule text-ink-soft',
  accent: 'border-accent bg-accent text-accent-ink',
  outline: 'border-accent text-accent',
  todo: 'border-dashed border-ink-soft/60 text-ink-soft',
}

export function Tag({ children, tone = 'neutral', className }) {
  return (
    <span className={clsx('inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-xs leading-5', tones[tone], className)}>
      {children}
    </span>
  )
}
