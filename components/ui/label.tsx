"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-xs font-medium text-[var(--muted)] mono mb-1.5 block tracking-wide",
        className,
      )}
      {...props}
    />
  ),
)
Label.displayName = "Label"

export { Label as default, Label }
