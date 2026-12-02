"use client"

import { Github, Linkedin, X, Mail } from "lucide-react"
import { SVGProps } from "react"

const ICONS: Record<string, React.ComponentType<SVGProps<SVGSVGElement>>> = {
  github: Github,
  linkedin: Linkedin,
  x: X,
  mail: Mail,
}

export function SocialIcon({
  name,
  size = 18,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const Icon = ICONS[name.toLowerCase()]
  if (!Icon) return null
  return <Icon className={className} width={size} height={size} />
}
