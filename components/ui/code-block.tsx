"use client"

import { useEffect, useRef, useState } from "react"
import { Copy, Check } from "lucide-react"

export function CodeBlock({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  async function copyToClipboard() {
    const code = preRef.current?.textContent ?? ""
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable; silently fail
    }
  }

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [copied])

  return (
    <div className="relative group mb-6">
      <button
        onClick={copyToClipboard}
        className="absolute right-3 top-3 h-8 w-8 rounded border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--accent)] transition-colors flex items-center justify-center p-0"
        aria-label="Copy code"
      >
        {copied ? (
          <Check className="w-4 h-4 text-[var(--green)]" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
      <pre
        ref={preRef}
        className={cn(
          "overflow-x-auto rounded-10 border border-[var(--border)] bg-[#0d0d12] p-4 text-xs mono text-[var(--text)]",
          className,
        )}
      >
        <code>{children}</code>
      </pre>
    </div>
  )
}

import { cn } from "@/lib/utils"
