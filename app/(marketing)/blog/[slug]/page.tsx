import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { ProjectArtwork } from "@/components/sections/artwork"
import { MDXRenderer } from "@/lib/mdx"
import { getPostBySlug, getAllPosts, extractHeadings } from "@/lib/mdx"
import { TableOfContents } from "@/components/sections/toc"
import { ShareButtons } from "@/components/sections/share-buttons"
import { formatDate } from "@/lib/utils"
import { siteConfig } from "@/config/site"

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  let post
  try {
    post = getPostBySlug(slug)
  } catch {
    return { title: "Not found" }
  }
  if (!post) return { title: "Not found" }
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
    openGraph: {
      title: post.meta.title,
      description: post.meta.excerpt,
      url: `${siteConfig.url}/blog/${slug}`,
      type: "article",
      authors: [post.meta.author.name],
      publishedTime: post.meta.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.excerpt,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let post
  try {
    post = getPostBySlug(slug)
  } catch {
    notFound()
  }
  if (!post) notFound()

  const { meta, source, readingTime } = post
  const all = getAllPosts()
  const index = all.findIndex((p) => p.slug === slug)
  const nextPost = all[index - 1]
  const prevPost = all[index + 1]
  const related = all
    .filter((p) => p.slug !== slug && p.category === meta.category)
    .slice(0, 3)

  const headings = extractHeadings(source)
  const url = `${siteConfig.url}/blog/${slug}`

  return (
    <article className="section" id="blog-post">
      <header className="container mb-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
          <div>
            <span className="mono text-xs text-[var(--accent)] mb-2 block">
              {meta.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text)] leading-[1.15] text-balance mb-4">
              {meta.title}
            </h1>
            <div className="flex items-center gap-4 text-xs mono text-[var(--muted)]">
              <span>{formatDate(meta.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{readingTime} min read</span>
              <span aria-hidden="true">·</span>
              <span>{meta.author.name}</span>
            </div>
          </div>
          <ProjectArtwork
            label={meta.title}
            className="hidden h-[120px] w-[200px] shrink-0 rounded-xl border border-[var(--border)] object-cover md:block"
          />
        </div>
        <ShareButtons url={url} title={meta.title} />
        <Separator />
      </header>

      <div className="container">
        <div className="lg:grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <MDXRenderer source={source} />
          </div>
          {headings.length > 0 && (
            <div className="lg:col-span-4">
              <TableOfContents headings={headings} />
            </div>
          )}
        </div>
      </div>

      <Separator className="mt-16 mb-10" />

      {related.length > 0 && (
        <section className="container">
          <h2 className="mb-6 text-2xl font-semibold text-[var(--text)]">
            Related articles
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <div
                key={p.slug}
                className="p-4 rounded-10 border border-[var(--border)] bg-[var(--card)]"
              >
                <span className="mono text-xs text-[var(--muted)] mb-1 block">
                  {p.category}
                </span>
                <Link
                  href={`/blog/${p.slug}`}
                  className="text-sm font-semibold text-[var(--text)] hover:underline underline-offset-2"
                >
                  {p.title}
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next */}
      <nav className="container mt-16 flex flex-col lg:flex-row justify-between gap-6 text-xs mono border-t border-[var(--border)] pt-8">
        {prevPost && (
          <Link
            href={`/blog/${prevPost.slug}`}
            className="flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)]"
          >
            ← {prevPost.title}
          </Link>
        )}
        {nextPost && (
          <Link
            href={`/blog/${nextPost.slug}`}
            className="flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)] ml-auto lg:ml-0"
          >
            {nextPost.title} →
          </Link>
        )}
      </nav>
    </article>
  )
}
