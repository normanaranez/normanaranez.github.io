import clsx from 'clsx'
import { motion } from 'framer-motion'

/** Big expanded-width heading with an optional one-line intro. */
export function SectionHeading({ id, title, intro, className }) {
  return (
    <header className={clsx('mb-12 max-w-3xl md:mb-16', className)}>
      <motion.h2
        id={id}
        initial={{ opacity: 0, fontVariationSettings: '"wdth" 62' }}
        whileInView={{ opacity: 1, fontVariationSettings: '"wdth" 125' }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="text-section font-extrabold tracking-[-0.03em] text-balance"
      >
        {title}
      </motion.h2>
      {intro && <p className="mt-5 max-w-[60ch] text-lede text-ink-soft text-pretty">{intro}</p>}
    </header>
  )
}
