import {
  Atom,
  BrainCircuit,
  Database,
  FileText,
  Globe,
  Route,
  Server,
  ShieldCheck,
  Waypoints,
} from 'lucide-react'

// Each flow only uses services and technologies listed in that project's real stack.
const FLOWS = {
  stocksavvy: {
    path: [
      { icon: Globe, label: 'HTTP request', detail: 'REST endpoint' },
      { icon: ShieldCheck, label: 'Spring Security', detail: 'JWT (RS256)' },
      { icon: Server, label: 'Spring Boot 4', detail: 'Hibernate Multi-Tenancy' },
      { icon: Database, label: 'PostgreSQL', detail: 'tenant-scoped data' },
    ],
    branch: {
      label: 'RAG pipeline',
      steps: [
        { icon: FileText, label: 'Apache Tika', detail: 'document extraction' },
        { icon: BrainCircuit, label: 'Spring AI', detail: 'embeddings' },
        { icon: Waypoints, label: 'pgvector', detail: 'semantic retrieval' },
      ],
    },
  },
  coursepilot: {
    path: [
      { icon: Atom, label: 'React', detail: 'student UI' },
      { icon: ShieldCheck, label: 'Spring Security', detail: 'JWT · RBAC' },
      { icon: Server, label: 'Spring Boot 4', detail: 'REST API' },
      { icon: Database, label: 'PostgreSQL · Redis', detail: 'course data · cache' },
    ],
    branch: {
      label: 'AI assistant',
      steps: [{ icon: BrainCircuit, label: 'Spring AI', detail: 'course assistant' }],
    },
  },
}

function FlowStep({ step, index }) {
  const Icon = step.icon

  return (
    <li className="flow-step">
      <div className="flow-node flex h-full items-center gap-2.5 border border-line bg-carbon/80 px-3 py-2.5">
        <span
          className="flow-node-icon grid size-7 shrink-0 place-items-center border border-amber/25 bg-amber/10 text-amber"
          style={{ animationDelay: `${index * 0.22}s` }}
        >
          <Icon size={14} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] leading-tight font-medium text-bone/90">
            {step.label}
          </span>
          <span className="mt-0.5 block font-mono text-[10px] leading-snug text-mist">
            {step.detail}
          </span>
        </span>
      </div>
    </li>
  )
}

export default function RequestFlow({ project }) {
  const flow = FLOWS[project.id]
  if (!flow) return null

  return (
    <figure className="plate border border-line bg-ink/45 p-4 sm:p-5">
      <figcaption className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-amber-soft uppercase">
        <Route size={13} aria-hidden="true" />
        Request flow
      </figcaption>

      <ol className="flow-steps mt-4">
        {flow.path.map((step, index) => (
          <FlowStep key={step.label} step={step} index={index} />
        ))}
      </ol>

      {flow.branch ? (
        <div className="mt-5 border-t border-line pt-4">
          <p className="font-mono text-[10px] tracking-[0.18em] text-mist uppercase">
            {flow.branch.label}
          </p>
          <ol className="flow-steps flow-steps-branch mt-2.5">
            {flow.branch.steps.map((step, index) => (
              <FlowStep key={step.label} step={step} index={flow.path.length + index} />
            ))}
          </ol>
        </div>
      ) : null}
    </figure>
  )
}
