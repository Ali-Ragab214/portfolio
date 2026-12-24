import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/data'
import { applyTheme, getInitialTheme, getStoredTheme, rememberTheme } from '../theme'
import { EASE } from './ui/motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() =>
    typeof window === 'undefined' ? 'dark' : getInitialTheme(),
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onSystemChange = (event) => {
      if (getStoredTheme()) return
      const next = event.matches ? 'light' : 'dark'
      applyTheme(next)
      setTheme(next)
    }
    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    applyTheme(next)
    rememberTheme(next)
    setTheme(next)
  }

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-line bg-ink/95 backdrop-blur-xl'
            : 'border-b border-transparent'
        }`}
      >
        <div
          className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber/40 to-transparent transition-opacity duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 md:h-20"
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-bone"
          >
            <span className="notch-sm grid size-9 place-items-center border border-amber/40 bg-carbon font-mono text-xs text-amber transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-on-amber">
              {PROFILE.monogram}
              <span className="sr-only">— home</span>
            </span>
            <span>
              ali<span className="text-amber">.</span>ghonim
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-2 text-sm font-medium text-mist transition-colors hover:text-bone"
                >
                  {link.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              className="notch-sm grid size-10 place-items-center border border-line bg-carbon text-bone transition-colors hover:border-amber/50 hover:text-amber"
            >
              {theme === 'light' ? (
                <Moon size={18} aria-hidden="true" />
              ) : (
                <Sun size={18} aria-hidden="true" />
              )}
            </button>

            <a
              href={PROFILE.cvPath}
              download
              className="notch-sm glow-amber hidden items-center gap-2 bg-amber px-4 py-2 text-sm font-semibold text-on-amber hover:bg-amber-soft sm:inline-flex"
            >
              <Download size={16} aria-hidden="true" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="notch-sm grid size-10 place-items-center border border-line bg-carbon text-bone transition-colors hover:border-amber/50 hover:text-amber lg:hidden"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 top-16 z-50 bg-ink md:top-20 lg:hidden"
          >
            <motion.ul
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
              }}
              className="flex h-full flex-col items-start justify-center gap-1 px-8 pb-24"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={{
                    closed: { opacity: 0, x: 32 },
                    open: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
                  }}
                  className="w-full"
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex w-full items-baseline gap-4 border-b border-line py-4 font-display text-3xl font-semibold text-bone transition-colors hover:text-amber"
                  >
                    <span className="font-mono text-xs text-amber">0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  closed: { opacity: 0, x: 32 },
                  open: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
                }}
                className="pt-6"
              >
                <a
                  href={PROFILE.cvPath}
                  download
                  onClick={() => setOpen(false)}
                  className="notch glow-amber inline-flex items-center gap-2 bg-amber px-6 py-3 font-semibold text-on-amber hover:bg-amber-soft"
                >
                  <Download size={18} aria-hidden="true" />
                  Download CV
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
