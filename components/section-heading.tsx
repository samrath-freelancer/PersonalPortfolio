"use client"

import { Separator } from "@/components/ui/separator"

export interface SectionHeadingProps {
  number?: string
  title: string
  sub?: string
}

export function SectionHeading({ number, title, sub }: SectionHeadingProps) {
  return (
    <>
      {number && (
        <div className="flex items-center gap-2 mb-2">
          <span className="section-number">{number}</span>
          <Separator className="h-[1px] flex-1" />
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--text)] tracking-tight text-balance mb-3">
        {title}
      </h2>
      {sub && (
        <p className="text-sm text-[var(--muted)] mb-8 leading-relaxed">{sub}</p>
      )}
    </>
  )
}
