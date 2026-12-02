"use client"

import { useEffect, useState, useRef } from "react"
import { slugify } from "@/lib/utils"

export function TableOfContents({
  headings,
}: {
  headings: Array<{ level: number; text: string; slug: string }>
}) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      (entries) => {
        let active: string | null = null
        for (const entry of entries) {
          if (entry.isIntersecting) {
            active = entry.target.id
          }
        }
        setActiveId(active)
      },
      { rootMargin: "-20% 0% -60% 0%", threshold: 0 },
    )
    headings.forEach((h) => {
      const el = document.getElementById(h.slug)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <aside className="sticky top-24 w-[260px] flex-shrink-0 px-4">
      <p className="mono text-xs text-[var(--muted)] mb-3">On this page</p>
      <nav
        ref={containerRef}
        className="flex flex-col gap-1 max-h-[70vh] overflow-y-auto scroll-chrome pr-2"
        aria-label="Table of contents"
      >
        {headings.map((h) => {
          const isActive = activeId === h.slug
          return (
            <a
              key={h.slug}
              href={`#${h.slug}`}
              className={cn(
                "block rounded-lg px-3 py-1.5 text-xs mono transition-colors",
                isActive
                  ? "bg-[var(--card)] text-[var(--accent)] border border-[var(--border-hover)]"
                  : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--card)]/50",
              )}
              style={{
                paddingLeft: `calc(1rem + ${(h.level - 2) * 12}px)`,
              }}
            >
              {h.text}
            </a>
          )
        })}
      </nav>
    </aside>
  )
}

import { cn } from "@/lib/utils"
