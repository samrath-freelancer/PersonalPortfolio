import type { Metadata } from "next"
import { SectionHeading } from "@/components/section-heading"
import { Separator } from "@/components/ui/separator"
import { MonogramArt } from "@/components/sections/artwork"
import { SkillsSection } from "@/components/sections/skills"
import { ExperienceSection } from "@/components/sections/experience-section"
import { EducationSection } from "@/components/sections/education-section"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description: "The approach, tools, and personal projects of Santhosh K.",
}

export default function AboutPage() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="shrink-0">
            <MonogramArt
              className="w-40 h-40 rounded-[24px] object-cover border border-[var(--border)]"
            />
          </div>
          <div className="flex-1 space-y-6">
            <SectionHeading
              number=""
              title="About me"
              sub="A longer bio, values, and how I work."
            />
            <p className="text-[var(--text)] leading-relaxed">
              I’m Santhosh K, a software engineer interested in how thoughtful
              product decisions and careful implementation come together. I
              value clear interfaces, dependable behavior, and code that is
              straightforward to maintain.
            </p>
            <p className="text-[var(--text)] leading-relaxed">
              The work here is intentionally practical: a portfolio, a set of
              engineering notes, and small details that make the experience
              easier to use. I keep learning by building, reviewing trade-offs,
              and writing down useful ideas.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-md btn-primary" href="/projects">Explore projects</a>
              <a className="btn btn-md btn-outline" href="/contact">Get in touch</a>
            </div>
          </div>
        </div>

        <Separator />

        <SectionHeading
          number=""
          title="The stack"
          sub="Technologies used across this portfolio."
        />
        <SkillsSection />

        <Separator />

        <ExperienceSection />

        <Separator />

        <EducationSection />
      </div>
    </section>
  )
}
