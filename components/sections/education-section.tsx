"use client"

import { SectionHeading } from "@/components/section-heading"
import { education } from "@/content/education"

export function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading
          number=""
          title="Learning through practice"
          sub="A project-led approach to growing as an engineer."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-10 border border-[var(--border)] bg-[var(--card)]"
            >
              <p className="mono text-xs text-[var(--muted)] mb-1">
                {item.institution}
              </p>
              <p className="text-sm font-semibold text-[var(--text)] mb-1">
                {item.degree}
              </p>
              <p className="mono text-xs text-[var(--muted)] mb-2">
                {item.field} · {item.year}
              </p>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-4">
                {item.description}
              </p>
              {item.certificateUrl && (
                <a
                  href={item.certificateUrl}
                  className="mono text-xs text-[var(--accent)] hover:underline underline-offset-2"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  View certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
