import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectArtwork } from "@/components/sections/artwork"
import { getProjectBySlug, getRelatedProjects } from "@/content/projects"
import { siteConfig } from "@/config/site"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: "Project not found" }
  return {
    title: `${project.title} — ${siteConfig.name}`,
    description: project.description,
    alternates: { canonical: `${siteConfig.url}/projects/${slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `${siteConfig.url}/projects/${slug}`,
      type: "website",
    },
    twitter: { card: "summary", title: project.title, description: project.description },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const related = getRelatedProjects(slug)

  return (
    <section className="section" id="project-detail">
      <div className="container">
        <nav className="mb-8 flex items-center gap-2 text-xs mono text-[var(--muted)]">
          <Link href="/projects" className="hover:text-[var(--text)]">
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text)]">{project.title}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <ProjectArtwork
              label={project.title}
              className="w-full h-[320px] rounded-10 object-cover border border-[var(--border)] mb-6"
            />
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span key={t} className="tag-pill">{t}</span>
              ))}
            </div>
            <h1 className="text-4xl font-bold text-[var(--text)] mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-[var(--text)] leading-relaxed mb-6">
              {project.description}
            </p>
            <div className="space-y-4">
              <div className="border-t border-[var(--border)] pt-6">
                <h2 className="text-lg font-semibold text-[var(--text)] mb-3">
                  Overview
                </h2>
                <p className="text-sm text-[var(--text)] leading-relaxed max-w-2xl">
                  {project.longDescription}
                </p>
              </div>
              {(project.github || project.live) && (
                <div className="border-t border-[var(--border)] pt-6">
                  <h2 className="text-lg font-semibold text-[var(--text)] mb-3">
                    Links
                  </h2>
                  <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 text-sm text-[var(--text)] hover:text-[var(--accent)] mono"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Source on GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      className="inline-flex items-center gap-2 text-sm text-[var(--text)] hover:text-[var(--accent)] mono"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Live demo
                    </a>
                  )}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-[var(--text)] mb-4">
                  Project
                </h2>
                <p className="mono text-xs text-[var(--muted)] mb-2">Project type</p>
                <p className="text-sm text-[var(--text)] mb-6">{project.status}</p>
                <p className="mono text-xs text-[var(--muted)] mb-2">Built with</p>
                <p className="text-sm text-[var(--text)] leading-relaxed">
                  {project.tech.join(" · ")}
                </p>
              </Card>
              {related.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-lg font-semibold text-[var(--text)] mb-4">
                    Related
                  </h2>
                  <div className="space-y-3">
                    {related.map((p) => (
                      <Link
                        key={p.id}
                        href={`/projects/${p.slug}`}
                        className="block p-3 rounded-10 border border-[var(--border)] bg-[var(--card)] text-[var(--text)] text-sm hover:border-[var(--border-hover)] hover:text-[var(--accent)] transition-colors"
                      >
                        {p.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
