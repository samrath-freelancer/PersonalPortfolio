"use client"

import { useState } from "react"
import { SectionHeading } from "@/components/section-heading"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function NewsletterSection() {
  const [status, setStatus] = useState<"idle" | "pending" | "ok" | "error">(
    "idle",
  )
  const [email, setEmail] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("pending")
    setErrorMessage("")

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || "Subscription failed.")
      setStatus("ok")
      setEmail("")
    } catch (err) {
      setStatus("error")
      setErrorMessage(
        err instanceof Error ? err.message : "Could not subscribe. Try again.",
      )
    }
  }

  return (
    <section id="newsletter" className="section">
      <div className="container">
        <SectionHeading
          number=""
          title="Newsletter"
          sub="A little signal. None of the noise."
        />
        <p className="text-sm text-[var(--muted)] mb-6 max-w-md">
          Occasional notes on what I'm building and learning. No spam, unsubscribe
          anytime.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1"
            disabled={status === "pending"}
          />
          <Button
            variant="primary"
            size="sm"
            disabled={status === "pending"}
          >
            {status === "pending" ? "Subscribing…" : "Count me in"}
          </Button>
        </form>
        {status === "ok" && (
          <p className="mt-4 text-sm text-[var(--green)]">
            Thanks — you're on the list.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-sm text-[var(--muted)]">{errorMessage}</p>
        )}
        <p className="mt-6 text-xs text-[var(--muted)] mono">
          Backend: <code className="mono">app/api/newsletter/route.ts</code> —
          configure <code className="mono">RESEND_API_KEY</code> (or your
          provider) in <code className="mono">.env.local</code>. Until then, the
          route returns a dev-only setup note.
        </p>
      </div>
    </section>
  )
}
