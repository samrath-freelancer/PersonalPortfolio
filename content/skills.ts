export type SkillGroup = {
  title: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    title: "Interface",
    items: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Framework",
    items: ["Next.js", "Node.js", "Framer Motion"],
  },
  {
    title: "Content",
    items: ["MDX", "Shiki", "Remark", "Gray Matter"],
  },
  {
    title: "Utilities",
    items: ["Zod", "Next Themes", "Lucide", "Resend"],
  },
]
