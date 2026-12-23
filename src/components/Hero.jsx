import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Phone, UserRound } from 'lucide-react'
import { MARQUEE_ITEMS, PROFILE, SOCIALS } from '../data/data'
import Magnetic from './ui/Magnetic'
import WatchCard from './ui/WatchCard'
import { EASE } from './ui/motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

const socialLinks = [
  { label: 'GitHub', href: SOCIALS.github, Icon: Github },
  { label: 'LinkedIn', href: SOCIALS.linkedin, Icon: Linkedin },
  { label: 'Email', href: SOCIALS.email, Icon: Mail },
  { label: 'Phone', href: SOCIALS.phone, Icon: Phone },
]

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen flex-col overflow-hidden pt-16 md:pt-20">
      {/* abstract watch-dial backdrop, original geometry */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(242_163_58/0.09),transparent_62%)]" />
        <svg
          viewBox="0 0 600 600"
          fill="none"
          stroke="currentColor"
          className="absolute top-24 -right-56 hidden size-[38rem] text-amber/25 md:block lg:-right-44 lg:size-[46rem]"
        >
          <g className="origin-center animate-orbit">
            <circle cx="300" cy="300" r="286" strokeWidth="1.5" strokeDasharray="1 9" />
            <circle cx="300" cy="300" r="238" strokeWidth="1" opacity="0.55" strokeDasharray="30 12" />
            <path d="M300 6v34M300 560v34M6 300h34M560 300h34" strokeWidth="1.5" />
          </g>
          <circle cx="300" cy="300" r="190" strokeWidth="1" opacity="0.45" />
          <path d="M300 110v380M110 300h380" strokeWidth="1" opacity="0.25" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/35 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-16 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-4 flex items-center font-mono text-xs whitespace-nowrap text-amber-soft sm:text-[13px]"
          >
            <span className="sr-only">GET /ali → 200 OK</span>
            <span className="hero-type-text" aria-hidden="true">
              GET /ali → 200 OK
            </span>
            <span className="hero-type-caret" aria-hidden="true" />
          </motion.p>

          <motion.p
            variants={item}
            className="notch-sm inline-flex items-center gap-2.5 border border-amber/25 bg-carbon/70 px-4 py-1.5 font-mono text-xs tracking-wide text-mist"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-amber" />
            </span>
            Open to backend &amp; AI opportunities
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-5xl leading-[0.98] font-bold tracking-tight sm:text-6xl xl:text-7xl"
          >
            Ali Ragab
            <br />
            <span className="text-gradient">Ghonim</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 font-display text-xl font-medium text-bone/90 sm:text-2xl">
            {PROFILE.title}
            <span className="mt-2 block font-mono text-sm font-normal tracking-wider text-amber sm:text-base">
              {PROFILE.specialties}
            </span>
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl leading-relaxed text-mist">
            {PROFILE.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-5 flex items-center gap-2 text-sm text-mist">
            <MapPin size={16} className="text-amber" aria-hidden="true" />
            {PROFILE.location}
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                className="notch glow-amber group inline-flex items-center gap-2 bg-amber px-7 py-3.5 font-semibold text-ink hover:bg-amber-soft"
              >
                View Projects
                <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={PROFILE.cvPath}
                download
                className="notch inline-flex items-center gap-2 border border-white/15 bg-white/[0.02] px-7 py-3.5 font-semibold text-bone transition-colors duration-300 hover:border-amber/60 hover:text-amber"
              >
                <Download size={18} aria-hidden="true" />
                Download CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <Magnetic strength={0.4}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    className="notch-sm grid size-11 place-items-center border border-white/10 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-amber/60 hover:text-amber"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </Magnetic>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* photo slot — swap in /public/images/profile.jpg and set PROFILE.photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <WatchCard cut="30px" bodyClassName="relative aspect-[4/5] overflow-hidden">
            {PROFILE.photo ? (
              <img
                src={PROFILE.photo}
                alt={`Portrait of ${PROFILE.name}`}
                width={640}
                height={800}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
              />
            ) : (
              <div className="night-grid flex h-full w-full flex-col items-center justify-center gap-4 text-mist">
                <UserRound size={72} strokeWidth={1.25} aria-hidden="true" />
                <p className="font-mono text-xs tracking-widest uppercase">Your photo goes here</p>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-ink/95 via-ink/40 to-transparent"
              aria-hidden="true"
            />
            <span className="absolute top-4 left-4 size-5 border-t border-l border-amber/80" aria-hidden="true" />
            <span className="absolute right-4 bottom-4 size-5 border-r border-b border-amber/80" aria-hidden="true" />
          </WatchCard>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.55, ease: EASE }}
            className="notch-sm absolute top-8 -right-3 border border-amber/35 bg-ink/90 px-4 py-2 font-mono text-xs text-amber-soft sm:-right-6"
          >
            spring boot 3.x
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.55, ease: EASE }}
            className="notch-sm absolute bottom-10 -left-3 border border-white/15 bg-ink/90 px-4 py-2 font-mono text-xs text-bone/80 sm:-left-6"
          >
            system design
          </motion.div>
        </motion.div>
      </div>

      {/* tech ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="relative border-y border-white/8 py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((tech, i) => (
            <span key={i} className="flex items-center gap-8 font-mono text-sm whitespace-nowrap text-mist">
              {tech}
              <span className="size-1.5 rotate-45 bg-amber/70" />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
