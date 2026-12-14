import { useEffect, useState } from 'react'
import { footer, profile, socials } from '../data/portfolio'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { SocialIcon } from './SocialIcon'

function useLocalTime(timeZone) {
  const format = () => new Intl.DateTimeFormat('en-US', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15_000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])
  return time
}

export function Footer() {
  const time = useLocalTime(profile.timezone)
  const { scrollTo } = useSmoothScroll()

  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-gutter py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-lg font-bold tracking-tight">
            Built with ☕ in {profile.city}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            It’s <time className="font-mono tabular-nums text-ink">{time}</time> here right now. {footer.copyright}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="inline-flex size-11 items-center justify-center rounded-full text-ink-soft hover:bg-accent-wash hover:text-accent">
              <SocialIcon name={s.icon} />
            </a>
          ))}
          <button type="button" onClick={() => scrollTo('top')} className="ml-2 inline-flex min-h-11 items-center rounded-sm px-3 text-sm font-semibold text-ink-soft hover:bg-accent-wash hover:text-accent">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
