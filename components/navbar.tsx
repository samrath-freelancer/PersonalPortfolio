"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { navLinks } from "@/content/nav"
import { ThemeToggle } from "@/components/theme-toggle"

const sections = ["hero", "about", "projects", "experience", "writing", "contact"]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState("hero")

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-10% 0% -65% 0%", threshold: 0 },
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav
      className={cn(
        "sticky top-0 z-40 border-b border-[var(--border)]",
        "bg-[var(--bg)]/80 backdrop-blur-md transition-colors",
        isScrolled ? "shadow-sm bg-[var(--bg)]/95" : "",
      )}
      aria-label="Main navigation"
    >
      <div className="container relative mx-auto flex h-16 items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="z-10 flex items-center gap-1.5"
          onClick={closeMenu}
        >
          <span className="mono text-sm font-bold text-[var(--text)] tracking-tight">
            SANTHOSH
          </span>
          <span className="mono text-sm font-bold text-[var(--accent)]">
            .
          </span>
          <span className="mono text-sm font-bold text-[var(--muted)]">K</span>
        </Link>

        {/* Desktop links + actions */}
        <div className="z-10 hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeId === link.href.split("#")[1]
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium mono transition-colors",
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--muted)] hover:text-[var(--text)]",
                )}
                onClick={closeMenu}
              >
                {link.name}
                {isActive && (
                  <span
                    className="absolute -bottom-2 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
              )}
              </Link>
            )
          })}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="primary" size="sm" href="/contact" onClick={closeMenu}>
              Get in touch
            </Button>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden z-10 rounded-xl p-2.5 text-[var(--text)] hover:bg-[var(--card)]"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ translateX: "-100%" }}
            animate={{ translateX: 0 }}
            exit={{ translateX: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 flex flex-col lg:hidden bg-[var(--card)] border-r border-[var(--border)]"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={closeMenu}
          >
            <div className="p-6 flex items-center justify-between border-b border-[var(--border)]">
              <Link
                href="/"
                className="mono text-sm font-bold text-[var(--text)]"
                onClick={closeMenu}
              >
                SANTHOSH.K
              </Link>
              <button
                onClick={closeMenu}
                className="p-1 text-[var(--muted)] hover:text-[var(--text)]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 px-6 py-4 overflow-y-auto">
              <ul className="space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeId === link.href.split("#")[1]
                  return (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block py-3 px-3 rounded-lg text-sm mono transition-colors border border-transparent",
                          isActive
                            ? "bg-[var(--card)] text-[var(--accent)] border-[var(--border-hover)]"
                            : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--card)]/50",
                        )}
                        onClick={closeMenu}
                      >
                        {link.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="px-6 pb-4 pt-4 border-t border-[var(--border)] space-y-3">
              <Button variant="primary" size="sm" href="/contact" onClick={closeMenu} className="w-full">
                Get in touch
              </Button>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
