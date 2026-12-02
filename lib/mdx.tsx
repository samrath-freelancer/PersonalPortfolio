import { join } from "path"
import { readFileSync, readdirSync } from "fs"
import matter from "gray-matter"
import * as runtime from "react/jsx-runtime"
import { compile, run } from "@mdx-js/mdx"
import remarkGfm from "remark-gfm"
import rehypePrettyCode from "rehype-pretty-code"
import { getSingletonHighlighter } from "shiki"

const postsDirectory = join(process.cwd(), "content/blog")

export interface PostFrontmatter {
  title: string
  slug: string
  date: string
  category: string
  tags: string[]
  excerpt: string
  coverImage?: string
  author: { name: string; avatar?: string }
}

export interface PostMeta extends PostFrontmatter {
  readingTime: number
}

export function getPostSlugs(): string[] {
  return readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
}

export function getPostBySlug(slug: string): {
  meta: PostFrontmatter
  source: string
  readingTime: number
} {
  const fullPath = join(postsDirectory, `${slug}.mdx`)
  const fileContents = readFileSync(fullPath, "utf8")
  const { data, content } = matter<string, any>(fileContents)

  return {
    meta: {
      ...(data as PostFrontmatter),
      slug,
    },
    source: content,
    readingTime: readingTimeFromText(content),
  }
}

export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => {
      const { meta, readingTime } = getPostBySlug(slug)
      return { ...meta, slug, readingTime } as PostMeta
    })
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime(),
    )
}

function readingTimeFromText(text: string): number {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

export function extractHeadings(source: string) {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm
  const headings: Array<{ level: number; text: string; slug: string }> = []
  let match: RegExpExecArray | null
  while ((match = headingRegex.exec(source)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    headings.push({
      level,
      text,
      slug: slugify(text),
    })
  }
  return headings
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

type MDXRendererProps = {
  source: string
}

export async function MDXRenderer({
  source,
}: MDXRendererProps) {
  const compiled = await compile(source, {
    outputFormat: "function-body",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: "min-dark",
          defaultLang: "ts",
          getHighlighter: getSingletonHighlighter,
        },
      ],
    ],
  })
  const { default: Content } = await run(String(compiled), {
    ...runtime,
    baseUrl: import.meta.url,
  })

  return (
    <div className="mdx-content">
      <Content />
    </div>
  )
}
