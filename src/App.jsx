import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Intro from './components/Intro'
import { shouldShowIntro } from './intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SpotlightCursor from './components/SpotlightCursor'

export default function App() {
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro())
  const closeIntro = useCallback(() => setShowIntro(false), [])

  return (
    <MotionConfig reducedMotion="user">
      {showIntro ? <Intro onDone={closeIntro} /> : null}
      <div className="relative isolate min-h-screen bg-ink font-body text-bone antialiased">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:bg-amber focus:px-4 focus:py-2 focus:font-semibold focus:text-on-amber"
        >
          Skip to content
        </a>
        <SpotlightCursor />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
