import type { Metadata } from "next"
import { SectionHeading } from "@/components/section-heading"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"
import { ContactForm } from "@/components/sections/contact-form"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: "Send a message to Santhosh K.",
}

export default function ContactPage() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          number=""
          title="Let's build something together."
          sub="Have a project, opportunity, or interesting idea? I'd love to hear from you."
        />
        <div className="lg:grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <ContactForm />
            <p className="mt-6 max-w-lg text-xs leading-relaxed text-[var(--muted)]">
              Messages are delivered by email. The delivery service must be
              configured before this form can send; if it is unavailable,
              you’ll see a clear error instead of a false confirmation.
            </p>
          </div>

          <div className="lg:col-span-5">
            <Card className="p-6">
              <Separator className="mb-6" />
              <p className="mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
                A helpful note
              </p>
              <p className="text-sm leading-relaxed text-[var(--text)]">
                A little context about your idea, goals, or timeline makes it
                easier to have a useful first conversation.
              </p>
              <Separator className="my-6" />
              <p className="mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
                Prefer to browse first?
              </p>
              <a
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]"
              >
                Explore the projects <span aria-hidden="true">→</span>
              </a>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
