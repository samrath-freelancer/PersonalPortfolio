"use client"

import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/content/experience"

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          number="03 /"
          title="Building & learning"
          sub="A personal project, built with care and evolving with every iteration."
        />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[3px] top-0 bottom-0 w-[1px] bg-[var(--border)]" />
          {experience.map((item) => (
            <div key={item.id} className="card relative mb-5 ml-4 p-6 pl-10 sm:p-8 sm:pl-12">
              <div className="absolute left-[3px] top-2 w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--accent)]" />
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <p className="mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
                    {item.organization}
                  </p>
                  <p className="text-sm font-semibold text-[var(--text)]">
                    {item.role}
                  </p>
                  <p className="mono text-xs text-[var(--muted)]">
                    {item.period} · {item.location}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-sm text-[var(--text)] leading-relaxed">
                {item.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.technologies.map((t, i) => (
                  <span key={`${i}-${t}`} className="tag-pill">
                    {t}
                  </span>
                ))}
              </div>
              {item.contributions.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm text-[var(--text)] list-disc pl-4">
                  {item.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
