import { getAllPosts } from "@/lib/mdx"
import { projects } from "@/content/projects"
import { siteConfig } from "@/config/site"

const staticRoutes = ["", "/about", "/projects", "/blog", "/contact"]

export default async function sitemap() {
  const posts = getAllPosts()

  const routes = [
    ...staticRoutes,
    ...projects.map((p) => `/projects/${p.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ]

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }))
}
