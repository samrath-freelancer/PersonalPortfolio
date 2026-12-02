"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { SocialIcon } from "@/components/social-icon"
import { socialLinks } from "@/content/socials"
import { siteConfig } from "@/config/site"

export function Hero() {
  return (
    <section id="hero" className="section relative overflow-hidden pb-20 pt-24 md:pb-28 md:pt-32">
      <div className="hero-bg" />
      <div className="grain" />
      <div className="container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[var(--accent)]" />
              <span className="mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                Software engineer
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6 text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-[var(--text)] text-balance sm:text-6xl lg:text-[4.5rem]"
            >
              SANTHOSH <span className="mono text-[var(--accent)]">K.</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="space-y-7"
            >
              <p className="max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
                {siteConfig.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="status-badge">
                  <span className="status-dot" aria-hidden="true" />
                  Thoughtful, practical engineering
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" size="md" href="#projects">
                  Explore my work
                </Button>
                <Button variant="ghost" size="md" href="#contact">
                  Get in touch
                </Button>
              </div>
              {socialLinks.length > 0 && (
                <div className="flex gap-3 pt-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-9 h-9 rounded-8 border border-[var(--border)] flex items-center justify-center text-[var(--muted)] transition-colors hover:text-[var(--accent)] hover:border-[var(--accent)]"
                      aria-label={social.ariaLabel}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <SocialIcon name={social.name} size={16} />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
          <div className="hero-visual relative">
            <div className="hero-orb" aria-hidden="true" />
            <div className="hero-orbit" aria-hidden="true" />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ rotateX: 1, rotateY: -2, y: -5 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 180, damping: 22 }}
              style={{ transformStyle: "preserve-3d" }}
              className="hero-principles card relative overflow-hidden p-6 md:p-8"
            >
              <div className="hero-card-layer hero-card-layer--header mb-10 flex items-center justify-between border-b border-[var(--border)] pb-5">
                <span className="mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  Engineering principles
                </span>
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              </div>
              <pre className="hero-card-layer hero-card-layer--code mono overflow-x-auto text-sm leading-8 text-[var(--muted)] sm:text-base">
                <code>
                  <span className="text-[var(--accent)]">const</span>{" "}
                  approach = {"{"}
                  {"\n"}  <span className="text-[var(--text)]">interfaces</span>:{" "}
                  <span className="text-[var(--accent)]">"clear"</span>,
                  {"\n"}  <span className="text-[var(--text)]">systems</span>:{" "}
                  <span className="text-[var(--accent)]">"reliable"</span>,
                  {"\n"}  <span className="text-[var(--text)]">details</span>:{" "}
                  <span className="text-[var(--accent)]">"considered"</span>,
                  {"\n"}  <span className="text-[var(--text)]">process</span>:{" "}
                  <span className="text-[var(--accent)]">"iterative"</span>,
                  {"\n"}{"}"}
                </code>
              </pre>
              <div className="hero-card-layer hero-card-layer--footer mt-12 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-5">
                <div>
                  <p className="mono text-xs uppercase tracking-wider text-[var(--muted)]">Focus</p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">Useful web products</p>
                </div>
                <div>
                  <p className="mono text-xs uppercase tracking-wider text-[var(--muted)]">Approach</p>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">Simple by design</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
