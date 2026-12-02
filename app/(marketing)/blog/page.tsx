import type { Metadata } from "next"
import { SectionHeading } from "@/components/section-heading"
import { PostCard } from "@/components/sections/post-card"
import { BlogFilters } from "@/components/sections/blog-filters"
import { getAllPosts } from "@/lib/mdx"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Writing — ${siteConfig.name}`,
  description: "Thoughts, tutorials, experiments, and things I'm learning.",
}

export const dynamic = "force-static"

const PAGE_SIZE = 6

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] }>
}) {
  const params = await searchParams
  const q = (params.q as string | undefined) ?? ""
  const category = (params.category as string | undefined) ?? ""
  const page = Math.max(1, Number(params.page) || 1)

  let posts = getAllPosts()
  const categories = Array.from(new Set(posts.map((p) => p.category))).sort()

  if (category) {
    posts = posts.filter((p) => p.category === category)
  }
  if (q) {
    const query = q.toLowerCase()
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.excerpt.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query)) ||
        p.category.toLowerCase().includes(query),
    )
  }

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const current = posts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  return (
    <section className="section" id="blog">
      <div className="container">
        <SectionHeading
          number=""
          title="Writing"
          sub="Practical notes on building, learning, and making software easier to maintain."
        />
        <BlogFilters
          categories={categories}
          currentPage={currentPage}
          totalPages={totalPages}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {current.length > 0 ? (
            current.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))
          ) : (
            <p className="col-span-full text-[var(--muted)]">
              No articles match your search or category.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
