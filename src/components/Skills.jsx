import { BrainCircuit, Code2, Database, FlaskConical, LayoutTemplate, Server, ShieldCheck, TerminalSquare } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/data'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import WatchCard from './ui/WatchCard'

const ICONS = {
  code: Code2,
  flask: FlaskConical,
  database: Database,
  brain: BrainCircuit,
  terminal: TerminalSquare,
  layout: LayoutTemplate,
  server: Server,
  shield: ShieldCheck,
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit behind the systems."
          description="Grouped by craft — from JVM fundamentals and system design to everything that ships a feature to production."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICONS[category.icon] ?? Code2

            return (
              <Reveal key={category.id} delay={index * 0.05} y={28} className="h-full">
                <WatchCard as="article" cut="16px" bodyClassName="p-6" className="group">
                  <header className="flex items-center gap-3">
                    <span className="notch-sm grid size-10 place-items-center border border-amber/25 bg-amber/10 text-amber transition-colors duration-300 group-hover:border-amber/60">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-bone">{category.title}</h3>
                  </header>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <span className="notch-sm inline-block border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[13px] font-medium text-mist transition-all duration-200 hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </WatchCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
