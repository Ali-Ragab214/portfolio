import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { ABOUT_SEGMENTS, STATS } from '../data/data'
import SectionHeading from './ui/SectionHeading'
import LanternMark from './ui/LanternMark'
import Reveal from './ui/Reveal'
import WatchCard from './ui/WatchCard'

function CountUp({ value, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(null)

  useEffect(() => {
    if (reduceMotion || !inView) return
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCount(v),
    })
    return () => controls.stop()
  }, [inView, value, reduceMotion])

  const display = reduceMotion ? value : (count ?? 0)

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      <span className="text-amber">{suffix}</span>
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="Software engineering, done properly."
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-mist">
              {ABOUT_SEGMENTS.map((paragraph, i) => (
                <p key={i}>
                  {paragraph.map((segment, j) =>
                    segment.hl ? (
                      <strong
                        key={j}
                        className="font-semibold text-bone decoration-amber/70 decoration-1 underline underline-offset-[6px]"
                      >
                        {segment.t}
                      </strong>
                    ) : (
                      <span key={j}>{segment.t}</span>
                    ),
                  )}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="flex flex-col gap-4 self-center">
            <ul className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.07} className="h-full">
                  <WatchCard as="li" cut="16px" bodyClassName="p-5">
                    <p className="font-display text-3xl font-bold text-bone sm:text-4xl">
                      <CountUp value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                    </p>
                    <p className="mt-2 text-xs leading-snug text-mist">{stat.label}</p>
                  </WatchCard>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.28} className="h-full">
              <WatchCard as="aside" cut="16px" bodyClassName="relative overflow-hidden p-5" className="group">
                <div className="relative z-10 flex items-center gap-4">
                  <span className="notch-sm grid h-14 w-12 shrink-0 place-items-center border border-amber/25 bg-amber/10 text-amber transition-colors duration-300 group-hover:border-amber/60">
                    <LanternMark strokeWidth={6} className="h-9 w-8" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-bone">Backend Night Watch</h3>
                    <p className="mt-1 text-xs leading-snug text-mist">On watch: APIs, logs &amp; uptime</p>
                  </div>
                </div>
              </WatchCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
