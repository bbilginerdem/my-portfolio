# Modern Portfolio & Blog

A high-performance, bilingual (EN/TR) personal portfolio and blog built with the latest web technologies. Clean, responsive design with smooth animations and a statically generated, SEO-friendly blog system.

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router, Turbopack)](https://nextjs.org/)
- **UI & Logic**: [React 19](https://react.dev/)
- **Language**: [TypeScript 7](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [@tailwindcss/typography](https://github.com/tailwindlabs/tailwindcss-typography)
- **i18n**: [next-intl 4](https://next-intl.dev/) — `en` / `tr`, locale-prefixed routes
- **Content**: MDX via [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote/rsc) + [gray-matter](https://github.com/jonschlinkert/gray-matter)
- **Code Highlighting**: [Shiki 4](https://shiki.style/) (`@shikijs/rehype`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Linting & Formatting**: [Biome](https://biomejs.dev/)
- **Analytics**: [Vercel Analytics](https://vercel.com/docs/analytics)
- **Typography**: [DM Sans](https://fonts.google.com/specimen/DM+Sans) + [Newsreader](https://fonts.google.com/specimen/Newsreader) (via `next/font`)
- **Hosting**: [Vercel](https://vercel.com/)

## ✨ Key Features

- **Bilingual by default**: every page, UI string and blog post is localized (`/en/...`, `/tr/...`) with hreflang alternates.
- **Statically generated blog**: all posts are prerendered at build time via `generateStaticParams`; unknown slugs return a real `404` (no soft 404s).
- **SEO**: dynamic `sitemap.xml` (both locales + hreflang), `robots.txt`, canonical URLs, `metadataBase`, server-rendered metadata, and JSON-LD graphs for `Person`, `WebSite`, `BlogPosting` and `BreadcrumbList`.
- **Feeds**: static RSS 2.0, Atom and JSON Feed 1.1 endpoints for each locale, advertised in page metadata and linked from the blog index.
- **Static search**: a build-time full-text term index per locale powers instant blog search with no runtime service or third-party script.
- **Tag filtering**: `/blog?tag=...` with an expandable tag list derived from frontmatter.
- **Modern UI/UX**: CSS entrance animations, interactive hover states, and generated per-post cover art when a post has no image.
- **Dark mode**: fully integrated toggle with a persistent theme context.
- **Safe contact**: email-copy functionality and social links — no contact-form backend to abuse.
- **Fast builds**: Turbopack for development and production.

## 🤖 Docs for agents

- [`AGENTS.md`](AGENTS.md) — start here: which doc to read for which task, commands, key rules and git workflow.
- [`SPEC.md`](SPEC.md) — product goals, architecture, routes, data, SEO, security and quality gates.
- [`DESIGN.md`](DESIGN.md) — colour tokens, typography, layout, components, motion and accessibility rules.
- [`BLOG.md`](BLOG.md) — writing bilingual posts, frontmatter, tags, generated and custom cover images, share images and the publishing checklist.

## 📂 Project Structure

- `app/[locale]/`: localized routes (home, blog index, blog post, 404) plus the root layout.
- `app/feeds/[locale]/` and `app/search-index/[locale]/`: static feed and full-text search routes.
- `components/seo/`: safe JSON-LD rendering.
- `components/layout/`: persistent shells (Header, Footer, language & theme switches).
- `components/home/`: landing page sections (Intro, Projects, Skills, Blogs, Contact).
- `components/blog/`: post cards, search explorer, tags, tag filter and share button.
- `components/ui/`: reusable primitives.
- `content/blog/{en,tr}/`: MDX posts — **adding a file here is all it takes to publish**. The listing page, tag filter, static search index, feeds, sitemap and "new post" badge all pick it up automatically.
- `messages/{en,tr}.json`: UI translations (keep the key sets in sync).
- `i18n/`: routing, navigation helpers and request config.
- `lib/`: blog loader, content helpers, static data, types, utilities, site config.

### Writing a post

Create the same slug in both locales:

```
content/blog/en/my-new-post.mdx
content/blog/tr/my-new-post.mdx
```

Frontmatter fields: `title`, `publishDate` (ISO 8601, UTC), `author`, `excerpt`, `readingTime`, `tags`, `category`. Optional: `image`, `imageAlt`, `seo`, `lastModified`. Translate the `tags` per locale — the tag filter is generated from them. Posts without an `image` get a generated cover; see [`BLOG.md`](BLOG.md) for the full workflow, custom artwork and OG images.

## 🛠️ Getting Started

```bash
pnpm install     # install dependencies
pnpm dev         # development server
pnpm build       # production build
pnpm start       # serve the production build
pnpm lint        # Biome check + autofix (pinned Biome)
pnpm lint:check  # Biome check without writing
```

## 🎯 Roadmap

Focused on two outcomes: converting visitors into freelance or company conversations, and making the bilingual blog easier to discover.

### Now — Win attention and trust

- [x] **Sharpen the hiring story:** clear services, experience proof, measurable project outcomes, and one primary contact CTA in both locales.
- [x] **Protect quality and trust:** fix dark-mode flash, encode tag query parameters, add security headers, and establish Lighthouse and accessibility baselines.

### Next — Grow the blog audience

- [x] **Improve post previews:** render cover images and add localized, branded OG images for every post.
- [x] **Make content discoverable:** add `BlogPosting`, `Person`, `BreadcrumbList`, and `WebSite` JSON-LD, plus RSS/Atom/JSON Feed and static search.
- [ ] **Improve long-form reading:** enable GFM tables, linked headings, and a generated table of contents for long posts.
- [ ] **Make publishing reliable:** validate frontmatter at build time, compute reading time automatically, and maintain a sustainable EN/TR publishing cadence.

### Later — Scale after validation

- [ ] **Strengthen engineering foundations:** add tests and CI, typed translations and environment variables, cache/ISR improvements, and image optimization.
- [ ] **Add audience features selectively:** comments, newsletter, and PWA support only when they serve a proven growth goal.

### Quality baseline

Local production baseline captured with Lighthouse 13.6.0 on 2026-11-29:

- **English homepage:** mobile 75 performance / 100 accessibility / 100 best practices / 92 SEO; desktop 99 / 100 / 100 / 92.
- **Accessibility:** 100 on the English homepage, Turkish homepage, English blog index, and Turkish article.
- **Local SEO note:** the canonical audit points at the production domain during localhost testing, which accounts for the 92 SEO score.

### ✅ Shipped recently

- [x] **Translate all blogs from English to Turkish.**
- [x] **MDX support** with Shiki syntax highlighting.
- [x] **Full UI localization** — share dialog, 404 page, header badge and metadata are no longer hardcoded English.
- [x] **Real 404s for unknown blog slugs** (`generateStaticParams` + `dynamicParams = false`), which also closed a path-traversal hole in the slug loader.
- [x] **Correct sitemap** — locale-prefixed URLs for both locales with hreflang alternates (previously every entry pointed at an unprefixed URL that 404'd).
- [x] **Deterministic post dates** pinned to UTC, so a post cannot render as "yesterday" depending on server timezone.
- [x] **Latest posts on the homepage** and **clickable project cards**.

---

Built with ❤️ by [Bilgin Erdem](https://github.com/bbilginerdem)
