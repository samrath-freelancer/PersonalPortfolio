"use client"

import { useCallback, useEffect, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function BlogFilters({
  categories,
  currentPage,
  totalPages,
}: {
  categories: string[]
  currentPage: number
  totalPages: number
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [query, setQuery] = useState(searchParams.get("q") ?? "")
  const [category, setCategory] = useState(searchParams.get("category") ?? "")
  const [page, setPage] = useState(Math.max(1, Number(searchParams.get("page")) || 1))

  const push = useCallback(
    (next: URLSearchParams) => {
      router.push(`${pathname}?${next.toString()}`, { scroll: false })
    },
    [router, pathname],
  )

  // Sync initial state from the URL on first load
  useEffect(() => {
    setQuery(searchParams.get("q") ?? "")
    setCategory(searchParams.get("category") ?? "")
    setPage(Math.max(1, Number(searchParams.get("page")) || 1))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value)
      const next = new URLSearchParams(searchParams)
      next.set("q", e.target.value)
      next.set("page", "1")
      push(next)
    },
    [push, searchParams],
  )

  const onCategoryChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setCategory(e.target.value)
      const next = new URLSearchParams(searchParams)
      next.set("category", e.target.value)
      next.set("page", "1")
      push(next)
    },
    [push, searchParams],
  )

  const onPageChange = useCallback(
    (delta: number) => {
      const next = new URLSearchParams(searchParams)
      next.set("page", String(Math.max(1, page + delta)))
      push(next)
    },
    [push, page, searchParams],
  )

  return (
    <form className="flex flex-col lg:flex-row gap-3 mb-10" onSubmit={(e) => e.preventDefault()}>
      <div className="relative flex-1 lg:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
        <Input
          type="search"
          value={query}
          onChange={onSearchChange}
          placeholder="Search articles…"
          className="pl-9"
        />
      </div>
      <select
        value={category}
        onChange={onCategoryChange}
        className="h-11 rounded-10 border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--text)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs mono">
        <p className="text-[var(--muted)]">
          Page {page}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => onPageChange(-1)}
            disabled={page <= 1}
            className={cn(
              "text-[var(--accent)] hover:underline",
              page <= 1 && "opacity-40 pointer-events-none",
            )}
          >
            ← Previous
          </button>
          <button
            onClick={() => onPageChange(1)}
            disabled={page >= totalPages}
            className={cn(
              "text-[var(--accent)] hover:underline",
              page >= totalPages && "opacity-40 pointer-events-none",
            )}
          >
            Next →
          </button>
        </div>
      </div>
    </form>
  )
}

import { cn } from "@/lib/utils"
