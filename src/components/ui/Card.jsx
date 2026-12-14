import clsx from 'clsx'

/** A flat "cell": sheet background, hairline rule, small radius. No drop shadows. */
export function Card({ as: Tag = 'div', className, children, ...props }) {
  return (
    <Tag className={clsx('rounded-sm border border-rule bg-sheet', className)} {...props}>
      {children}
    </Tag>
  )
}
