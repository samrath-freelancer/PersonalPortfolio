"use client"

import { Separator } from "@/components/ui/separator"
import { SocialIcon } from "@/components/social-icon"
import { socialLinks } from "@/content/socials"
import { navLinks } from "@/content/nav"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-8 pb-10">
          <div className="flex items-center gap-1.5">
            <span className="mono text-sm font-bold text-[var(--text)] tracking-tight">
              SANTHOSH
            </span>
            <span className="mono text-sm font-bold text-[var(--accent)]">.</span>
            <span className="mono text-sm font-bold text-[var(--muted)]">K</span>
          </div>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Thoughtful web experiences, built with clarity and care.
          </p>
          {socialLinks.length > 0 && (
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label={social.ariaLabel}
              >
                <SocialIcon name={social.name} size={16} />
              </a>
              ))}
            </div>
          )}
        </div>

        <Separator />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 pb-8 text-xs text-[var(--muted)] mono leading-6">
          <div className="flex flex-wrap gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[var(--text)]"
              >
                {link.name}
              </a>
            ))}
          </div>
          <p className="whitespace-nowrap">© Santhosh K · {year}</p>
        </div>
      </div>
    </footer>
  )
}
