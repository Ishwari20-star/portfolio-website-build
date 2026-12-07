import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '@/lib/projects'

function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <li>
      <a href={project.href} className="group flex flex-col gap-5">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority={priority}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="flex items-center gap-1.5 text-xl font-medium tracking-tight">
              {project.title}
              <ArrowUpRight
                className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </h3>
            <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground text-pretty">
            {project.summary}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <span className="text-foreground">{project.role}</span>
            {project.tags.map((tag) => (
              <span key={tag}>/ {tag}</span>
            ))}
          </div>
        </div>
      </a>
    </li>
  )
}

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="work-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Selected work
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A few projects from the last four years. Case studies available on request.
          </p>
        </div>
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} priority={index < 2} />
          ))}
        </ul>
      </div>
    </section>
  )
}
