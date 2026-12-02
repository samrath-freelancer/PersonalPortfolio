"use client"

import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { projects } from "@/content/projects"
import { ProjectArtwork } from "@/components/sections/artwork"

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Card className="group grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative min-h-56 overflow-hidden sm:min-h-64 lg:min-h-[320px]">
        <ProjectArtwork
          label={project.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute left-4 top-4 rounded-full border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-1.5 mono text-[10px] uppercase tracking-[0.14em] text-[var(--text)] backdrop-blur-sm">
          {project.status}
        </span>
      </div>
      <CardContent className="flex flex-col justify-between gap-8 p-5 sm:p-7 lg:p-8">
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tag-pill">
                {t}
              </span>
            ))}
          </div>
          <CardTitle className="text-xl sm:text-2xl">{project.title}</CardTitle>
          <CardDescription className="mt-3 max-w-xl text-base leading-relaxed">
            {project.description}
          </CardDescription>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                className="inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--accent)] mono"
                rel="noopener noreferrer"
                target="_blank"
              >
                GitHub <ExternalLink size={14} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                className="inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--accent)] mono"
                rel="noopener noreferrer"
                target="_blank"
              >
                Live demo <ExternalLink size={14} />
              </a>
            )}
          </div>
          <a
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 font-medium text-xs text-[var(--accent)] mono"
          >
            Details <ArrowRight size={14} />
          </a>
        </div>
      </CardContent>
    </Card>
  )
}

export function ProjectsSection() {
  const featured = projects.filter((p) => p.featured)
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            number="02 /"
            title="Selected projects"
            sub="A small collection of work, starting with this site."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[var(--accent)] font-medium mono hover:underline underline-offset-2"
          >
            View all projects <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid max-w-4xl gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
