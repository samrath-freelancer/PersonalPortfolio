import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectArtwork } from "@/components/sections/artwork"
import { getAllPosts, type PostMeta } from "@/lib/mdx"

export function WritingSection() {
  const posts: PostMeta[] = getAllPosts().slice(0, 3)

  return (
    <section id="writing" className="section">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            number="04 /"
            title="Field notes"
            sub="Practical notes on building for the web and writing maintainable software."
          />
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[var(--accent)] font-medium mono hover:underline underline-offset-2"
          >
            All writing <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.slug} className="overflow-hidden">
              <div className="h-40 overflow-hidden">
                <ProjectArtwork
                  label={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="pt-5">
                <span className="mono text-xs text-[var(--accent)] mb-2 block">
                  {post.category}
                </span>
                <h3 className="text-base font-semibold text-[var(--text)] mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-[var(--muted)] mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-xs text-[var(--muted)]">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mono text-xs text-[var(--accent)] hover:underline underline-offset-2"
                  >
                    Read more
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
