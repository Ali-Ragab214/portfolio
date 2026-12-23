import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { GraduationCap, Globe } from 'lucide-react'
import { EDUCATION, LANGUAGES } from '../data/data'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import WatchCard from './ui/WatchCard'

export default function Education() {
  const timelineRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 58%'],
  })
  const smoothedProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  })

  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Where the foundation was built."
        />

        <ol
          ref={timelineRef}
          className="relative ml-3 max-w-3xl space-y-10 border-l border-white/10 pl-8 md:ml-6 md:pl-12"
        >
          <motion.span
            className="absolute top-0 bottom-0 -left-px w-px origin-top bg-gradient-to-b from-amber via-amber/80 to-amber/40"
            style={{ scaleY: reduceMotion ? 1 : smoothedProgress }}
            aria-hidden="true"
          />
          {EDUCATION.map((entry, i) => (
            <Reveal key={entry.id} delay={i * 0.08} y={32}>
              <li className="group relative">
                <span
                  className="absolute top-2 -left-[2.32rem] size-2.5 rotate-45 border border-amber bg-ink shadow-[0_0_12px_rgb(242_163_58/0.45)] transition-transform duration-300 group-hover:scale-125 md:-left-[3.32rem]"
                  aria-hidden="true"
                />

                <p className="notch-sm inline-flex items-center gap-2 border border-amber/20 bg-carbon px-3 py-1 font-mono text-xs text-amber-soft">
                  <GraduationCap size={14} aria-hidden="true" />
                  {entry.period}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-bone transition-colors duration-300 group-hover:text-amber sm:text-2xl">
                  {entry.degree}
                </h3>
                <p className="mt-1 text-sm text-mist">
                  <span className="font-medium text-bone/85">{entry.org}</span>
                  <span className="mx-2 text-white/20">•</span>
                  {entry.place}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-mist">
                      <span className="mt-2.5 h-px w-2.5 shrink-0 bg-amber/70" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.12}>
          <div className="mt-16 md:max-w-3xl">
            <WatchCard cut="18px" bodyClassName="flex flex-wrap items-center gap-4 p-6">
              <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-mist uppercase">
                <Globe size={16} className="text-amber" aria-hidden="true" />
                Languages
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {LANGUAGES.map((lang) => (
                  <li
                    key={lang.name}
                    className="notch-sm border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-bone/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber/45 hover:text-amber"
                  >
                    <strong className="font-semibold">{lang.name}</strong>
                    <span className="mx-1.5 text-white/25" aria-hidden="true">·</span>
                    <span className="text-mist">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </WatchCard>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
