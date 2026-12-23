import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { PROFILE, SOCIALS } from '../data/data'
import Magnetic from './ui/Magnetic'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-bone">
            {PROFILE.name}
            <span className="text-amber">.</span>
          </p>
          <p className="mt-1 text-xs text-mist">
            © {year} — Built with React, Tailwind &amp; Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="notch-sm grid size-10 place-items-center border border-white/10 text-mist transition-all duration-300 hover:border-amber/60 hover:text-amber"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="notch-sm grid size-10 place-items-center border border-white/10 text-mist transition-all duration-300 hover:border-amber/60 hover:text-amber"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>

          <Magnetic strength={0.4}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="notch-sm glow-amber grid size-11 place-items-center border border-white/10 bg-carbon text-bone transition-colors duration-300 hover:border-amber hover:bg-amber hover:text-ink"
            >
              <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
