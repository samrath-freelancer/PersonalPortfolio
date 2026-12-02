"use client"

import { Copy, Link as LinkIcon, Mail } from "lucide-react"
import { useState } from "react"

export function ShareButtons({
  url,
  title,
}: {
  url: string
  title: string
}) {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-8 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
        aria-label="Share on X"
      >
        <span className="mono text-xs">X</span>
      </a>
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-8 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
        aria-label="Share on LinkedIn"
      >
        <span className="mono text-xs">in</span>
      </a>
      <button
        onClick={copyLink}
        className="w-10 h-10 rounded-8 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
        aria-label={copied ? "Copied!" : "Copy link"}
      >
        {copied ? <Copy className="w-4 h-4 text-[var(--green)]" /> : <LinkIcon className="w-4 h-4" />}
      </button>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}
        className="w-10 h-10 rounded-8 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
        aria-label="Share via email"
      >
        <Mail className="w-4 h-4" />
      </a>
    </div>
  )
}
