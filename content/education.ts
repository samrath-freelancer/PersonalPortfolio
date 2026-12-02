export type EducationItem = {
  id: string
  institution: string
  degree: string
  field: string
  year: string
  description: string
  certificateUrl?: string
}

export const education: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Independent learning",
    degree: "Project-based practice",
    field: "Web engineering",
    year: "Ongoing",
    description:
      "Exploring modern web development through small, iterative projects and clear technical notes.",
  },
]
