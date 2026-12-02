export type ExperienceItem = {
  id: string
  organization: string
  role: string
  period: string
  location: string
  description: string
  technologies: string[]
  contributions: string[]
  type: "job" | "internship" | "freelance" | "milestone"
}

export const experience: ExperienceItem[] = [
  {
    id: "portfolio",
    organization: "Personal project",
    role: "Portfolio & engineering notes",
    period: "Ongoing",
    location: "Independent",
    description:
      "Designing and evolving this site as a clear home for selected work and practical writing. The project pairs a considered visual system with a content-driven Next.js implementation.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    contributions: [
      "Built reusable, responsive sections with accessible navigation and light/dark themes.",
      "Added filterable project listings, MDX articles, and validated contact flows.",
    ],
    type: "milestone",
  },
]
