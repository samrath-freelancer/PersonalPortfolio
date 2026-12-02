import type { Metadata } from "next"
import { SectionHeading } from "@/components/section-heading"
import { ProjectList } from "@/components/sections/project-list"
import { projects } from "@/content/projects"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Projects — ${siteConfig.name}`,
  description: "A selection of projects built by Santhosh K, Software Engineer.",
}

export const dynamic = "force-static"

export default function ProjectsPage() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          number=""
          title="Projects"
          sub="Selected work, with the thinking and implementation behind it."
        />
        <ProjectList projects={projects} />
      </div>
    </section>
  )
}
