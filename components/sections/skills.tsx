"use client"

import { SectionHeading } from "@/components/section-heading"
import { Separator } from "@/components/ui/separator"
import { skills } from "@/content/skills"

export function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          number=""
          title="The stack"
          sub="A snapshot of the technologies used to build this portfolio."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((group) => (
            <div
              key={group.title}
              className="p-6 rounded-10 border border-[var(--border)] bg-[var(--card)]"
            >
              <div className="flex items-center gap-2 mb-4">
                <code className="mono text-xs text-[var(--accent)]">
                  {group.title}
                </code>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tag-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
