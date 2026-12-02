"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-10 border border-[var(--border)] bg-[var(--card)]">
      <p className="mono text-xs text-[var(--muted)] mb-1">{label}</p>
      <p className="text-sm text-[var(--text)]">{value}</p>
    </div>
  )
}

export function AboutPreview() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          number="01 /"
          title="The approach"
          sub="Good software. Better conversations."
        />
        <div className="lg:grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[var(--text)] leading-relaxed">
              I’m Santhosh, a software engineer drawn to the craft behind
              useful digital products: clear interfaces, reliable behavior,
              and code that stays understandable as a project grows.
            </p>
            <p className="text-[var(--text)] leading-relaxed">
              This site brings together selected work and practical notes on
              building for the web. I value steady iteration, thoughtful
              details, and making technical decisions that are easy to explain.
            </p>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 mono text-xs text-[var(--muted)] overflow-x-auto">
              {`while (curious) { build(); share(); }`}
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-[var(--accent)] font-medium mono hover:underline underline-offset-2"
            >
              More about me <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:col-span-5 lg:mt-0">
            <InfoCard label="Role" value="Software engineer" />
            <InfoCard label="Focus" value="Web applications" />
            <InfoCard label="Principle" value="Clarity first" />
            <InfoCard label="Practice" value="Build, refine, share" />
          </div>
        </div>
      </div>
    </section>
  )
}
