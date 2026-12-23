import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { ABOUT_SEGMENTS, STATS } from '../data/data'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import WatchCard from './ui/WatchCard'

// Original hooded lantern-keeper on a tower parapet — no franchise references.
function NightWatchmanIcon() {
  return (
    <svg
      viewBox="0 0 64 80"
      className="h-11 w-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="53" cy="44.5" r="9.5" fill="currentColor" stroke="none" opacity="0.08" />
      <path d="M26.5 26C26.5 14 29.5 7 33 7C36.5 7 39.5 14 39.5 26" />
      <path d="M29.8 23.5C29.8 16.5 31.2 12.5 33 12.5C34.8 12.5 36.2 16.5 36.2 23.5" opacity="0.7" />
      <path d="M26.5 26C21 31 17.5 45 15.5 70" />
      <path d="M39.5 26C46 33 49 51 50 70" />
      <path d="M31 40C28.8 48 28 57 27.8 65" opacity="0.55" />
      <path d="M40 34C45.5 33 49 34 53 35.5V39" />
      <path d="M48.5 39H57.5" />
      <path d="M49.5 39L50.6 50H55.4L56.5 39" />
      <path d="M50 50H56" />
      <path d="M53 42.2C54.2 43.5 54 45 53 46C52 45 51.8 43.5 53 42.2Z" />
      <path d="M45.6 44.5L43.6 43.8M60.4 44.5L62.4 43.8" opacity="0.8" />
      <path d="M6 70H60" opacity="0.6" />
    </svg>
  )
}

// Original geometric lantern/beacon watermark for the card — decorative only.
function BeaconMark() {
  return (
    <svg
      viewBox="0 0 160 160"
      className="pointer-events-none absolute top-1/2 -right-3 h-36 w-36 -translate-y-1/2 text-amber opacity-[0.13] select-none"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="80" cy="29" r="6" />
      <path d="M80 35V38" />
      <path d="M58 54L66 38H94L102 54Z" />
      <path d="M62 54H98L93 98H67Z" />
      <path d="M80 63C86.5 70.5 85.5 78.5 80 83.5C74.5 78.5 73.5 70.5 80 63Z" />
      <path d="M68 98H92M74 106H86" />
      <path d="M42 56C34 65 34 76 42 85M30 45C17 59 17 81 30 95" />
      <path d="M118 56C126 65 126 76 118 85M130 45C143 59 143 81 130 95" />
    </svg>
  )
}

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
                <BeaconMark />
                <div className="relative z-10 flex items-center gap-4">
                  <span className="notch-sm grid h-14 w-12 shrink-0 place-items-center border border-amber/25 bg-amber/10 text-amber transition-colors duration-300 group-hover:border-amber/60">
                    <NightWatchmanIcon />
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
