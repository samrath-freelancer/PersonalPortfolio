"use client"

import { SectionHeading } from "@/components/section-heading"
import { Separator } from "@/components/ui/separator"
import { beyondCode } from "@/content/beyond-code"

const ICONS: Record<string, string> = {
  "book-open": "📖",
  book: "📚",
  "code-2": "💻",
  "git-branch": "🌿",
  palette: "🎨",
  bot: "🤖",
}

export function BeyondCodeSection() {
  return (
    <section id="beyond-code" className="section">
      <div className="container">
        <SectionHeading
          number=""
          title="Beyond the Code"
          sub="Uncrowded. Things I do when I'm not shipping."
        />
        <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {beyondCode.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2 p-3 rounded-10 border border-[var(--border)] bg-[var(--card)] hover:border-[var(--border-hover)] transition-colors">
              <span className="text-2xl">{ICONS[item.icon] ?? "•"}</span>
              <p className="text-xs text-center text-[var(--muted)] mono leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
