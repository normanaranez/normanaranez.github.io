import { motion } from 'framer-motion'
import { Button } from './ui/Button'

/** Shown for any unknown path (GitHub Pages serves 404.html = the app). */
export function NotFound() {
  const path = typeof window !== 'undefined' ? window.location.pathname.replace(/^\/+|\/+$/g, '') || 'page' : 'page'
  const table = path.replace(/[^a-z0-9_]+/gi, '_').slice(0, 40).toLowerCase()

  return (
    <main id="main" className="bg-cells relative grid min-h-[100svh] place-items-center px-gutter">
      <div className="relative w-full max-w-2xl rounded-sm border border-rule bg-sheet p-6 sm:p-10">
        <p className="font-mono text-sm text-ink-soft">
          <span className="text-accent">postgres=#</span> SELECT * FROM {table};
        </p>
        <p className="mt-2 font-mono text-sm text-rose-700 dark:text-rose-300">ERROR: relation &quot;{table}&quot; does not exist</p>
        <motion.h1
          initial={{ fontVariationSettings: '"wdth" 62', opacity: 0 }}
          animate={{ fontVariationSettings: '"wdth" 125', opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-[clamp(5rem,20vw,10rem)] font-black leading-[0.85] tracking-[-0.05em]"
        >
          404
        </motion.h1>
        <p className="mt-4 text-lede text-ink-soft">This page isn’t in the database. It may have moved, or the link has a typo.</p>
        <Button href="/" className="mt-8">
          Back to the homepage
        </Button>
      </div>
    </main>
  )
}
