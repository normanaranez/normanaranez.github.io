import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { featuredProject, projects } from './data/portfolio'
import { useKonami } from './hooks/useKonami'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { About } from './components/About'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { CustomCursor } from './components/CustomCursor'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { NotFound } from './components/NotFound'
import { Projects } from './components/Projects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { Testimonials } from './components/Testimonials'
import { WhyHireMe } from './components/WhyHireMe'

const ProjectModal = lazy(() => import('./components/ProjectModal'))
const QueryConsole = lazy(() => import('./components/QueryConsole'))

const BASE = import.meta.env.BASE_URL // '/' for this user site
const isHome = () => {
  const path = window.location.pathname
  return path === BASE || path === `${BASE}index.html` || path === BASE.replace(/\/$/, '')
}

export default function App() {
  const { scrollTo } = useSmoothScroll()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [consoleOpen, setConsoleOpen] = useState(false)
  const [projectId, setProjectId] = useState(null)

  const openConsole = useCallback(() => setConsoleOpen(true), [])
  const closeConsole = useCallback(() => setConsoleOpen(false), [])
  const closeProject = useCallback(() => setProjectId(null), [])
  const openProject = useCallback(
    (id) => (id === featuredProject.id ? scrollTo('work') : setProjectId(id)),
    [scrollTo],
  )

  useKonami(openConsole)

  // Ctrl/Cmd + K toggles the command palette.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    console.log('%cpostgres=# SELECT secret FROM portfolio;', 'color:#2a44f0;font-family:monospace;font-size:13px')
    console.log('%c(1 row) ↑ ↑ ↓ ↓ ← → ← → B A', 'font-family:monospace')
  }, [])

  if (!isHome()) return <NotFound />

  const project = projects.find((p) => p.id === projectId)

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <CustomCursor />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main">
        <Hero />
        <About />
        <Skills onOpenProject={openProject} />
        <Projects onOpenProject={openProject} />
        <Experience />
        <WhyHireMe />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onOpenConsole={openConsole} />

      <Suspense fallback={null}>
        <AnimatePresence>{project && <ProjectModal key={project.id} project={project} onClose={closeProject} />}</AnimatePresence>
        <AnimatePresence>{consoleOpen && <QueryConsole key="console" onClose={closeConsole} />}</AnimatePresence>
      </Suspense>
    </MotionConfig>
  )
}
