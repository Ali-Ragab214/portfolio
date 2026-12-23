import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { PROFILE, SOCIALS } from '../data/data'
import Magnetic from './ui/Magnetic'
import Reveal from './ui/Reveal'
import WatchCard from './ui/WatchCard'
import { EASE } from './ui/motion'

const heading = ["Let's", 'build', 'something', 'together.']

const channels = [
  {
    label: 'Email',
    value: PROFILE.email,
    href: SOCIALS.email,
    Icon: Mail,
    copyable: true,
  },
  {
    label: 'Phone',
    value: PROFILE.phoneDisplay,
    href: SOCIALS.phone,
    Icon: Phone,
  },
  {
    label: 'Location',
    value: PROFILE.location,
    Icon: MapPin,
  },
]

function EmailCard({ channel }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = SOCIALS.email
    }
  }

  return (
    <WatchCard cut="14px" bodyClassName="flex h-full items-center gap-4 p-5">
      <span className="notch-sm grid size-11 shrink-0 place-items-center border border-amber/25 bg-amber/10 text-amber">
        <channel.Icon size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-xs tracking-widest text-mist uppercase">{channel.label}</p>
        <a
          href={channel.href}
          className="block truncate text-sm font-medium text-bone transition-colors hover:text-amber"
        >
          {channel.value}
        </a>
      </div>
      <button
        type="button"
        onClick={copyEmail}
        aria-label={copied ? 'Email copied' : 'Copy email address'}
        className="notch-sm ml-auto grid size-9 shrink-0 place-items-center border border-white/10 text-mist transition-colors hover:border-amber/50 hover:text-amber"
      >
        {copied ? <Check size={15} className="text-amber" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      </button>
    </WatchCard>
  )
}

function ChannelCard({ channel }) {
  if (channel.copyable) return <EmailCard channel={channel} />

  const isAccent = channel.label === 'Phone'

  const inner = (
    <>
      <span
        className={`notch-sm grid size-11 shrink-0 place-items-center border ${
          isAccent ? 'border-amber/25 bg-amber/10 text-amber' : 'border-white/12 bg-white/[0.03] text-bone'
        }`}
      >
        <channel.Icon size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0 text-left">
        <p className="font-mono text-xs tracking-widest text-mist uppercase">{channel.label}</p>
        <p className="text-sm font-medium text-bone">{channel.value}</p>
      </div>
    </>
  )

  const classes = 'w-full'

  return channel.href ? (
    <WatchCard as="a" href={channel.href} cut="14px" bodyClassName="flex h-full items-center gap-4 p-5" className={classes}>
      {inner}
    </WatchCard>
  ) : (
    <WatchCard cut="14px" bodyClassName="flex h-full items-center gap-4 p-5" className={classes}>
      {inner}
    </WatchCard>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_45%,rgb(242_163_58/0.07),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-2.5 font-mono text-sm tracking-[0.22em] text-mist uppercase">
            <span className="h-px w-6 bg-amber/70" aria-hidden="true" />
            Get in touch
            <span className="h-px w-6 bg-amber/70" aria-hidden="true" />
          </p>
        </Reveal>

        <h2
          className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl"
          aria-label="Let's build something together."
        >
          {heading.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 26, rotateX: 40 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
              className={`mr-[0.28em] inline-block ${i === heading.length - 1 ? 'text-gradient' : ''}`}
              aria-hidden="true"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-mist">
            Backend roles, freelance APIs, AI integrations, or a good conversation about system design — my inbox is always open.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-8">
            <Magnetic strength={0.35}>
              <a
                href={SOCIALS.email}
                className="notch glow-amber inline-flex items-center gap-2.5 bg-amber px-9 py-4 font-display text-lg font-bold text-ink hover:bg-amber-soft"
              >
                <Mail size={20} aria-hidden="true" />
                Say Hello
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={0.15 + i * 0.07} className="h-full">
              <ChannelCard channel={channel} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Magnetic strength={0.4}>
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="notch-sm grid size-12 place-items-center border border-white/10 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-amber/60 hover:text-amber"
              >
                <Github size={20} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="notch-sm grid size-12 place-items-center border border-white/10 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-amber/60 hover:text-amber"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
