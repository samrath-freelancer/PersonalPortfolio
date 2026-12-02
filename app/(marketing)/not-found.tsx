import Link from "next/link"
import type { Metadata } from "next"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "404 — Not found",
}

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="text-center py-20">
          <div className="mono text-6xl font-bold text-[var(--text)] mb-2">
            404: route not found
          </div>
          <p className="text-[var(--muted)] mono mb-8">
            The page you requested doesn't exist. Check the URL or head home.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--accent)] font-medium mono hover:underline underline-offset-2"
          >
            ← Back home
          </Link>
        </div>
      </div>
    </section>
  )
}
