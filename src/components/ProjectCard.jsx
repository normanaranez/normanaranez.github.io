import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { useFinePointer } from '../hooks/useMediaQuery'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Tag } from './ui/Tag'

/** Cover art when a project has no screenshot: its main technology set large over a cell grid. */
function GeneratedCover({ project }) {
  return (
    <div aria-hidden className="bg-cells relative flex size-full items-end justify-between overflow-hidden bg-paper p-4 [background-size:48px_24px]">
      <span className="whitespace-nowrap text-[5.5rem] font-black leading-[0.8] tracking-[-0.05em] text-transparent wdth-expanded [-webkit-text-stroke:1.5px_var(--accent)] transition-colors duration-500 group-hover:text-accent">
        {project.tech[0]}
      </span>
      <span className="font-mono text-xs text-ink-soft">{project.year}</span>
    </div>
  )
}

export function ProjectCard({ project, onOpen }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const tilt = fine && !reduced
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    if (!tilt) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={tilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className="group relative flex min-w-0 flex-col rounded-sm border border-rule bg-sheet transition-colors hover:border-accent"
    >
      <div className="aspect-[16/9] overflow-hidden rounded-t-sm border-b border-rule">
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <GeneratedCover project={project} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-ink-soft">{project.category}</p>
        <h3 className="mt-1 text-2xl font-extrabold tracking-tight">
          {/* The stretched button makes the whole card open the case study. */}
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
            aria-haspopup="dialog"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 text-ink-soft text-pretty">{project.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech">
          {project.tech.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            Case study <FiArrowUpRight aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex size-11 items-center justify-center rounded-full text-ink-soft hover:bg-accent-wash hover:text-accent"
              aria-label={`${project.title} on GitHub`}
            >
              <FiGithub aria-hidden size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
