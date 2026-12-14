import { useEffect, useState } from 'react'

/**
 * Returns the id of the section crossing the middle of the viewport,
 * or null when none is (for example, at the very top over the hero).
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(',')

  useEffect(() => {
    const order = key.split(',')
    const els = order.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id)))
        // Last section (in page order) that covers the band wins.
        setActive(order.filter((id) => visible.has(id)).pop() ?? null)
      },
      // A thin band across the middle of the screen.
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}
