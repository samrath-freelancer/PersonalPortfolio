export type Project = {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  tech: string[]
  github: string
  live: string
  featured: boolean
  status: string
}

export const projects: Project[] = [
  {
    id: "portfolio",
    slug: "portfolio-and-field-notes",
    title: "Portfolio & field notes",
    description:
      "A thoughtful home for selected work, practical engineering notes, and a clear way to get in touch.",
    longDescription:
      "This portfolio brings project stories and technical writing into one responsive experience. It uses typed content, MDX articles, reusable interface components, accessible navigation, theme switching, and validated contact flows.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX", "Framer Motion"],
    github: "",
    live: "",
    featured: true,
    status: "Personal project",
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getRelatedProjects(slug: string, limit = 2) {
  return projects.filter((project) => project.slug !== slug).slice(0, limit)
}
