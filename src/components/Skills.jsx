import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Atom,
  BadgeCheck,
  Blocks,
  Bot,
  Boxes,
  BrainCircuit,
  Braces,
  Building2,
  Cat,
  CircleCheck,
  ClipboardList,
  Code2,
  Coffee,
  Container,
  Cpu,
  Cylinder,
  Database,
  FileCode2,
  FileJson,
  FileSearch,
  FileText,
  Flame,
  FlaskConical,
  Gem,
  GitBranch,
  Github,
  Hash,
  KeyRound,
  Layers,
  Layers3,
  LayoutGrid,
  LayoutTemplate,
  Leaf,
  LockKeyhole,
  MessageSquare,
  Milestone,
  Network,
  Package,
  Puzzle,
  RefreshCw,
  Route,
  Scale,
  Scaling,
  Send,
  Server,
  Shapes,
  Shield,
  ShieldCheck,
  Sparkles,
  Table2,
  TableProperties,
  Terminal,
  TestTube,
  UsersRound,
  Waypoints,
  Workflow,
  Zap,
} from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/data'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import WatchCard from './ui/WatchCard'
import { EASE } from './ui/motion'

const CATEGORY_ICONS = {
  code: Code2,
  flask: FlaskConical,
  database: Database,
  brain: BrainCircuit,
  terminal: Terminal,
  layout: LayoutTemplate,
  server: Server,
  shield: ShieldCheck,
}

const SKILL_ICONS = {
  'Java 17/21': Coffee,
  'Spring Boot 4.x': Leaf,
  'Spring Security': ShieldCheck,
  'Spring Data JPA': Database,
  Hibernate: Boxes,
  'Hibernate Multi-Tenancy': Building2,
  'Spring AI': Sparkles,
  'C# (ASP.NET Core)': Hash,
  TypeScript: FileCode2,
  SQL: Table2,
  React: Atom,
  Laravel: Flame,
  'Ruby on Rails': Gem,
  'REST API Design': Route,
  'Clean Architecture': Layers,
  'Layered Architecture': Layers3,
  'Multi-Tenancy (schema-per-tenant)': Building2,
  OOP: Boxes,
  SOLID: Puzzle,
  'Design Patterns': Shapes,
  'Dependency Injection': Workflow,
  'HLD/LLD': Network,
  'Horizontal/Vertical Scaling': Scaling,
  'Load Balancing': Scale,
  'Caching Strategies': Zap,
  'SQL vs NoSQL': Database,
  'Fault Tolerance': Shield,
  'Microservices (fundamentals)': Blocks,
  'JWT Authentication (RS256)': KeyRound,
  RBAC: UsersRound,
  BCrypt: LockKeyhole,
  'OAuth2 (fundamentals)': BadgeCheck,
  PostgreSQL: Database,
  pgvector: Waypoints,
  MySQL: Cylinder,
  MongoDB: Leaf,
  Redis: Zap,
  'Relational Database Design': Table2,
  'JPA/Hibernate ORM': TableProperties,
  Flyway: Milestone,
  'JUnit 5': FlaskConical,
  Mockito: TestTube,
  Testcontainers: Container,
  'Unit Testing': CircleCheck,
  'Integration Testing': Workflow,
  'OpenAI API': Bot,
  'LLM Integration & Agents': BrainCircuit,
  'RAG Pipelines': FileSearch,
  'Prompt Engineering': MessageSquare,
  'Agentic AI (basics)': Cpu,
  'Context Engineering (basics)': FileText,
  'Apache Tika': FileText,
  Docker: Container,
  Git: GitBranch,
  GitHub: Github,
  Linux: Terminal,
  Maven: Package,
  'CI/CD (fundamentals)': RefreshCw,
  Postman: Send,
  'Swagger/OpenAPI 3': FileJson,
  'Agile/Scrum': ClipboardList,
  JavaScript: Braces,
  NestJS: Cat,
  Angular: Shield,
  'Bootstrap 5': LayoutGrid,
}

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id)
  const tabRefs = useRef([])

  const activeIndex = Math.max(
    0,
    SKILL_CATEGORIES.findIndex((category) => category.id === activeId),
  )
  const active = SKILL_CATEGORIES[activeIndex]
  const ActiveIcon = CATEGORY_ICONS[active.icon] ?? Code2

  function handleTabKeyDown(event, index) {
    const last = SKILL_CATEGORIES.length - 1
    let nextIndex = null

    if (event.key === 'ArrowRight') nextIndex = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? last : index - 1
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = last

    if (nextIndex === null) return
    event.preventDefault()
    const next = SKILL_CATEGORIES[nextIndex]
    setActiveId(next.id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit behind the systems."
          description="Grouped by craft — from JVM fundamentals and system design to everything that ships a feature to production."
        />

        <Reveal y={28}>
          <div
            role="tablist"
            aria-label="Skill categories"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {SKILL_CATEGORIES.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.icon] ?? Code2
              const selected = category.id === activeId

              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`skill-tab-${category.id}`}
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`skills-tab notch-sm inline-flex shrink-0 items-center gap-2 border px-3.5 py-2 font-mono text-xs transition-colors duration-200 ${
                    selected
                      ? 'border-amber/60 bg-amber/10 text-amber'
                      : 'border-white/10 bg-white/[0.02] text-mist hover:border-amber/35 hover:text-bone'
                  }`}
                >
                  <Icon size={14} aria-hidden="true" />
                  {category.title}
                </button>
              )
            })}
          </div>

          <div className="mt-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                id="skills-panel"
                role="tabpanel"
                aria-labelledby={`skill-tab-${active.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                <WatchCard as="article" cut="18px" bodyClassName="p-6 sm:p-7">
                  <header className="flex items-center gap-3">
                    <span className="notch-sm grid size-10 shrink-0 place-items-center border border-amber/25 bg-amber/10 text-amber">
                      <ActiveIcon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-bone">{active.title}</h3>
                  </header>

                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {active.skills.map((skill) => {
                      const Icon = SKILL_ICONS[skill] ?? Sparkles

                      return (
                        <li key={skill}>
                          <span className="notch-sm inline-flex items-center gap-2 border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[13px] font-medium text-mist transition-all duration-200 hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber">
                            <Icon
                              size={14}
                              strokeWidth={1.8}
                              className="shrink-0 text-amber/85"
                              aria-hidden="true"
                            />
                            {skill}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </WatchCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
