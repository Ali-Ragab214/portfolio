import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import ProjectGallery from './ProjectGallery'
import RequestFlow from './RequestFlow'
import WatchCard from './ui/WatchCard'

const highlightIcon = (
  <svg viewBox="0 0 12 12" className="mt-1.5 size-3 shrink-0 text-amber" aria-hidden="true">
    <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
  </svg>
)

export default function ProjectCard({ project }) {
  return (
    <WatchCard as="article" cut="24px" className="group" bodyClassName="relative overflow-hidden p-6 sm:p-9">
      <span
        className="pointer-events-none absolute -top-5 right-4 font-display text-[6.5rem] leading-none font-bold text-amber/[0.06] select-none sm:text-[8.5rem]"
        aria-hidden="true"
      >
        {project.index}
      </span>

      <div className="relative flex flex-col">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wider">
          <span className="text-amber">{project.type}</span>
          <span className="text-mist/40">/</span>
          <span className="text-mist">{project.role}</span>
        </p>

        <h3 className="mt-3 font-display text-2xl font-bold text-bone transition-colors duration-300 group-hover:text-amber sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 font-display text-base text-bone/70 italic sm:text-lg">{project.tagline}</p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-mist">
              {highlightIcon}
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="notch-sm border border-line bg-carbon px-2.5 py-1 font-mono text-[11px] text-bone/75 transition-colors duration-200 hover:border-amber/45 hover:text-amber"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3 pt-1">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="notch glow-amber inline-flex items-center gap-2 bg-amber px-5 py-2.5 text-sm font-semibold text-on-amber hover:bg-amber-soft"
            >
              <Github size={16} aria-hidden="true" />
              Source code
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span
              className="notch-sm inline-flex cursor-not-allowed items-center gap-2 border border-dashed border-line-strong px-5 py-2.5 text-sm font-medium text-mist/60"
              title="Repository will be published soon"
            >
              <Github size={16} aria-hidden="true" />
              Repo coming soon
            </span>
          )}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="notch inline-flex items-center gap-2 border border-line-strong px-5 py-2.5 text-sm font-semibold text-bone transition-colors duration-300 hover:border-amber/60 hover:text-amber"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Live demo
            </a>
          ) : null}
        </div>
      </div>

      <div className="relative mt-7">
        <RequestFlow project={project} />
      </div>

      <div className="relative mt-8">
        <ProjectGallery project={project} />
      </div>
    </WatchCard>
  )
}
