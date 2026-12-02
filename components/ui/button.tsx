"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline"
  size?: "sm" | "md"
  href?: string
  target?: React.HTMLAttributeAnchorTarget
  rel?: string
}

const Button = React.forwardRef<any, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, target, rel, ...props }, ref) => {
    const { type, ...rest } = props

  const variants = {
    variant: {
      primary:
        "bg-[var(--accent)] border-[var(--accent)] text-[var(--bg)] hover:brightness-110",
      ghost:
        "bg-transparent text-[var(--text)] hover:bg-[var(--card)] hover:border-[var(--border-hover)]",
      outline:
        "bg-transparent text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
    },
    size: {
      sm: "h-9 px-3 text-xs",
      md: "h-11 px-4 text-sm",
    },
  }

  const Tag: React.ElementType = href ? "a" : "button"
  const ownProps = href ? { href, target, rel } : { type }
  const buttonProps: any = {
    ...ownProps,
    ...rest,
    ref: ref as React.Ref<any>,
    className: cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors border border-[var(--border)] disabled:pointer-events-none disabled:opacity-50",
      variants.variant[variant],
      variants.size[size],
      className,
    ),
  }
  return React.createElement(Tag, buttonProps)
})
Button.displayName = "Button"

export { Button as default, Button }
