# Santhosh K — Personal Portfolio & Blog

A production-quality personal portfolio and technical blog for Santhosh K,
Software Engineer. Built with Next.js (App Router), TypeScript, Tailwind CSS,
Framer Motion, Lucide, and MDX.

Dark theme by default, content-driven (no hard-coded achievements), and
designed to be edited by dropping files into `/content` and `/config`.

## Tech stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS (design tokens in `tailwind.config.ts`)
- Framer Motion (animations)
- Lucide React (icons)
- MDX via `@mdx-js/mdx` + Shiki (`rehype-pretty-code`) for blog posts
- Zod (form validation), Resend (contact/newsletter email)
- `next-sitemap`-compatible `sitemap.ts`, `robots.ts`, RSS route handler

## Project structure

```
san-k-portfolio/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout, fonts, theme provider
│   ├── globals.css               # Design tokens, base styles
│   ├── sitemap.ts, robots.ts     # SEO
│   ├── rss.xml/route.ts          # Blog RSS feed
│   ├── api/contact/route.ts      # Contact form (Resend)
│   └── api/newsletter/route.ts   # Newsletter signup (Resend)
├── app/(marketing)/              # Public pages
│   ├── page.tsx                  # Home (single-page scroll sections)
│   ├── about/page.tsx
│   ├── projects/page.tsx         # Project gallery + filters
│   ├── projects/[slug]/page.tsx  # Project detail
│   ├── blog/page.tsx             # Blog listing + search + filters
│   ├── blog/[slug]/page.tsx      # Article + TOC + share + prev/next
│   ├── contact/page.tsx          # Working contact form
│   └── not-found.tsx             # Custom 404
├── components/                   # Navbar, Footer, sections, UI primitives
├── content/                      # Editable content (JSON/TS configs + MDX)
│   ├── blog/*.mdx                # Blog articles — drop a file to add one
│   ├── projects.ts               # Project data
│   ├── experience.ts             # Timeline entries
│   ├── education.ts
│   ├── skills.ts                 # Skill groups (single source of truth)
│   ├── socials.ts
│   ├── nav.ts
│   └── beyond-code.ts
├── config/site.ts                # Site metadata, links, placeholders
├── lib/                          # utils, MDX loader
├── .env.example                  # Copy to .env.local and fill in
└── README.md
```

## Install

```bash
npm install
```

Copy the example environment file:

```bash
cp .env.example .env.local
```

Then fill in `.env.local` with your values (see "Environment variables" below).

## Run

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # production server
npm run lint     # ESLint
```

## Where to edit content

- **Brand and metadata:** `config/site.ts`.
- **Projects:** `content/projects.ts` — add a project when its details and links are ready.
- **Journey and learning:** `content/experience.ts` and `content/education.ts`.
- **Stack shown on the site:** `content/skills.ts`.
- **Social links:** `content/socials.ts` — the list can stay empty until profile URLs are available.
- **Writing:** add an MDX article under `content/blog/`.

The starter content describes the portfolio itself and general engineering
notes. Add personal work history, education, contact details, and project links
only when the details are confirmed.

## Add a blog post

Create a new file at `content/blog/your-slug.mdx` with this frontmatter:

```mdx
---
title: "Your article title"
slug: "your-slug"
date: "2026-12-01"
category: "Web Development"
tags: ["Next.js", "TypeScript"]
excerpt: "One or two sentence summary."
coverImage: "data:image/svg+xml,..."  # optional
author:
  name: "Santhosh K"
---

Write your article in MDX. Code blocks are syntax highlighted automatically
and get a copy button.
```

The blog listing, `/blog/[slug]`, sitemap, RSS feed, and related-articles
sections pick up new posts automatically — no redesign needed.

## Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (sitemap, OG, RSS) |
| `RESEND_API_KEY` | Resend API key for contact + newsletter |
| `CONTACT_FROM_EMAIL` | Verified "from" address for contact mail |
| `CONTACT_TO_EMAIL` | Where contact form messages are delivered |
| `NEWSLETTER_FROM_EMAIL` | From address for newsletter notifications |
| `NEWSLETTER_TO_EMAIL` | Where new-subscriber notices go |

Until `RESEND_API_KEY` and the mail addresses are set, the contact and
newsletter routes return a `503` with a clear setup message — no fake
"success" is ever shown. `NEXT_PUBLIC_SITE_URL` should be set to the canonical
deployed URL before publishing.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import it in Vercel (framework preset: Next.js).
3. Add the environment variables from `.env.local` in Vercel
   **Settings → Environment Variables**.
4. Deploy. `sitemap.xml`, `robots.txt`, and `/rss.xml` are generated at build
   time.

## Notes

- Project artwork is generated locally as decorative interface illustrations;
  replace it with real product screenshots when those are available.
- Dark and light themes are both supported from the navbar.
- Personal credentials and contact details are intentionally omitted until
  confirmed.