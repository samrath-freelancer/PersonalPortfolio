"use client"

import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

export function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          number=""
          title="Have something in mind?"
          sub="A project, a question, or an idea worth exploring—start the conversation."
        />
        <div className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--card)] text-[var(--accent)]">
              <MessageCircle size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="font-medium text-[var(--text)]">Tell me what you’re thinking</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Share a little context and I’ll take it from there.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#101710] transition-transform hover:translate-x-0.5"
          >
            Start a conversation <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
