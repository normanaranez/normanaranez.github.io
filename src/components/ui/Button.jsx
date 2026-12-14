import { forwardRef } from 'react'
import clsx from 'clsx'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 text-[0.9375rem] font-semibold tracking-tight ' +
  'transition-[background-color,color,border-color,transform] duration-200 ease-out-quint active:scale-[0.97] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-accent text-accent-ink hover:bg-ink hover:text-paper',
  outline: 'border border-ink/80 text-ink hover:border-accent hover:bg-accent-wash hover:text-accent',
  ghost: 'text-ink hover:bg-accent-wash hover:text-accent',
}

/** Renders an <a> when given href, otherwise a <button>. */
export const Button = forwardRef(function Button({ href, variant = 'primary', className, children, ...props }, ref) {
  const classes = clsx(base, variants[variant], className)
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a ref={ref} href={href} className={classes} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button ref={ref} type="button" className={classes} {...props}>
      {children}
    </button>
  )
})
