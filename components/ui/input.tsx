"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--text)] placeholder-[var(--muted)] focus:outline-none focus:ring-1 transition-colors",
        error
          ? "border-red-500/60 focus:ring-red-500/60"
          : "border-[var(--border)] focus:ring-[var(--accent)]",
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = "Input"

export { Input as default, Input }
