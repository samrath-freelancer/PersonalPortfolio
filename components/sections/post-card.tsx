"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectArtwork } from "@/components/sections/artwork"
import { formatDate } from "@/lib/utils"
import type { PostMeta } from "@/lib/mdx"

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Card className="overflow-hidden">
      <div className="h-44 md:h-52 overflow-hidden">
        <ProjectArtwork
          label={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <CardContent className="pt-5">
        <span className="mono text-xs text-[var(--accent)] mb-2 block">
          {post.category}
        </span>
        <Link
          href={`/blog/${post.slug}`}
          className="text-base font-semibold text-[var(--text)] mb-2 leading-snug hover:underline underline-offset-4"
        >
          {post.title}
        </Link>
        <p className="text-sm text-[var(--muted)] mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between gap-3">
          <span className="mono text-xs text-[var(--muted)]">
            {formatDate(post.date)} &middot; {post.readingTime} min read
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
