import { motion } from 'framer-motion'
import { EASE } from './motion'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`mb-14 md:mb-20 ${centered ? 'text-center' : ''}`}>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.45, ease: EASE }}
        className={`flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-amber uppercase ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-7 bg-amber/70" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-7 bg-amber/70" aria-hidden="true" />
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
        className="mt-4 font-display text-4xl font-bold tracking-tight text-bone sm:text-5xl"
      >
        {title}
      </motion.h2>

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
          className={`mt-4 max-w-2xl text-base leading-relaxed text-mist ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  )
}
