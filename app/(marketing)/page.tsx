import type { Metadata } from "next"
import { Hero } from "@/components/sections/hero"
import { AboutPreview } from "@/components/sections/about-preview"
import { SkillsSection } from "@/components/sections/skills"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { WritingSection } from "@/components/sections/writing-section"
import { ContactSection } from "@/components/sections/contact-section"
import { BackToTop } from "@/components/back-to-top"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.tagline,
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <WritingSection />
      <ContactSection />
      <BackToTop />
    </>
  )
}
