"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import Link from "next/link"
import { ProjectCard } from "@/components/sections/projects-section"
import { Input } from "@/components/ui/input"
import type { Project } from "@/content/projects"
import { cn } from "@/lib/utils"

export function ProjectList({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("")
  const [tag, setTag] = useState<string | null>(null)

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tech))).sort()

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.tech.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      const matchesTag = !tag || p.tech.includes(tag)
      return matchesQuery && matchesTag
    })
  }, [query, tag, projects])

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 items-end mb-10">
        <div className="relative flex-1 lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
          <Input
            type="search"
            placeholder="Search projects…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTag(null)}
            className={cn("tag-pill", !tag && "bg-[var(--accent)] border-[var(--accent)] text-[#0a0a0f]")}
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t === tag ? null : t)}
              className={cn("tag-pill", tag === t && "bg-[var(--accent)] border-[var(--accent)] text-[#0a0a0f]")}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid max-w-4xl gap-6">
        {filtered.length > 0 ? (
          filtered.map((p) => <ProjectCard key={p.id} project={p} />)
        ) : (
          <p className="col-span-full text-[var(--muted)]">
            No projects match your filters.
          </p>
        )}
      </div>
      {filtered.length > 0 && (
        <p className="mt-6 text-xs text-[var(--muted)] mono">
          {filtered.length} of {projects.length} project(s) shown.
        </p>
      )}
    </>
  )
}
