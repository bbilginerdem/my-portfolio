# Modern Portfolio & Blog

A high-performance, bilingual (EN/TR) personal portfolio and blog built with the latest web technologies. Clean, responsive design with smooth animations and a statically generated, SEO-friendly blog system.

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router, Turbopack)](https://nextjs.org/)
- **UI & Logic**: [React 19](https://react.dev/)
- **Language**: [TypeScript 7](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [@tailwindcss/typography](https://github.com/tailwindlabs/tailwindcss-typography)
- **Animations**: [Motion](https://motion.dev/) (`motion/react`)
- **i18n**: [next-intl 4](https://next-intl.dev/) — `en` / `tr`, locale-prefixed routes
- **Content**: MDX via [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote/rsc) + [gray-matter](https://github.com/jonschlinkert/gray-matter)
- **Code Highlighting**: [Shiki 4](https://shiki.style/) (`@shikijs/rehype`)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Linting & Formatting**: [Biome](https://biomejs.dev/)
- **Analytics**: [Vercel Analytics](https://vercel.com/docs/analytics)
- **Typography**: [DM Sans](https://fonts.google.com/specimen/DM+Sans) (via `next/font`)
- **Hosting**: [Vercel](https://vercel.com/)

## ✨ Key Features

- **Bilingual by default**: every page, UI string and blog post is localized (`/en/...`, `/tr/...`) with hreflang alternates.
- **Statically generated blog**: all posts are prerendered at build time via `generateStaticParams`; unknown slugs return a real `404` (no soft 404s).
- **SEO**: dynamic `sitemap.xml` (both locales + hreflang), `robots.txt`, canonical URLs, `metadataBase` and server-rendered metadata.
- **Tag filtering**: `/blog?tag=...` with an expandable tag list derived from frontmatter.
- **Modern UI/UX**: glassmorphism, scroll-linked entrance animations, interactive hover states.
- **Dark mode**: fully integrated toggle with a persistent theme context.
- **Safe contact**: email-copy functionality and social links — no contact-form backend to abuse.
- **Fast builds**: Turbopack for development and production.

## 📂 Project Structure

- `app/[locale]/`: localized routes (home, blog index, blog post, 404) plus the root layout.
- `components/layout/`: persistent shells (Header, Footer, language & theme switches).
- `components/home/`: landing page sections (Intro, Projects, Skills, Blogs, Contact).
- `components/blog/`: post tags, tag filter, share button.
- `components/ui/`: reusable primitives.
- `content/blog/{en,tr}/`: MDX posts — **adding a file here is all it takes to publish**. The listing page, tag filter, sitemap and "new post" badge all pick it up automatically.
- `messages/{en,tr}.json`: UI translations (keep the key sets in sync).
- `i18n/`: routing, navigation helpers and request config.
- `lib/`: blog loader, content helpers, static data, types, utilities, site config.

### Writing a post

Create the same slug in both locales:

```
content/blog/en/my-new-post.mdx
content/blog/tr/my-new-post.mdx
```

Frontmatter fields: `title`, `publishDate` (ISO 8601, UTC), `author`, `excerpt`, `readingTime`, `tags`, `category`. Optional: `image`, `imageAlt`, `seo`, `lastModified`. Translate the `tags` per locale — the tag filter is generated from them.

## 🛠️ Getting Started

```bash
pnpm install     # install dependencies
pnpm dev         # development server
pnpm build       # production build
pnpm start       # serve the production build
pnpm lint        # Biome check + autofix
```

## 🎯 Roadmap (TODOs)

### ✅ Shipped recently

- [x] **Translate all blogs from English to Turkish.**
- [x] **MDX support** with Shiki syntax highlighting.
- [x] **Full UI localization** — share dialog, 404 page, header badge and metadata are no longer hardcoded English.
- [x] **Real 404s for unknown blog slugs** (`generateStaticParams` + `dynamicParams = false`), which also closed a path-traversal hole in the slug loader.
- [x] **Correct sitemap** — locale-prefixed URLs for both locales with hreflang alternates (previously every entry pointed at an unprefixed URL that 404'd).
- [x] **Deterministic post dates** pinned to UTC, so a post cannot render as "yesterday" depending on server timezone.
- [x] **Latest posts on the homepage** and **clickable project cards**.

### 🔍 SEO & Discovery

- [ ] **Dynamic OG images** per post with [`next/og`](https://nextjs.org/docs/app/api-reference/file-conventions/opengraph-image) `ImageResponse` (`opengraph-image.tsx`), localized and branded.
- [ ] **JSON-LD structured data**: `BlogPosting`, `Person`, `BreadcrumbList` and `WebSite` with search action.
- [ ] **RSS / Atom / JSON Feed** via a route handler (`app/feed.xml/route.ts`) so the blog is subscribable.
- [ ] **Image sitemap entries** and `lastModified` sourced from git history rather than `publishDate`.
- [ ] **Post cover images**: the `image` / `imageAlt` frontmatter fields exist but are unused — render them as the card hero and OG fallback.

### 📦 Content Pipeline

- [ ] **Type-safe content layer**: replace `gray-matter` + `as BlogMetadata` casts with [Velite](https://velite.js.org/) or [Content Collections](https://content-collections.dev/) so frontmatter is zod-validated at build time.
- [ ] **Computed reading time** (`reading-time`) instead of a hand-maintained `readingTime` number that drifts from the actual word count.
- [ ] **remark-gfm + rehype-slug** for tables, autolinked headings and a generated table of contents on long posts.
- [ ] **MDX components map**: reusable callouts, figures and comparison blocks inside posts.

### ⚡ Performance & Rendering

- [ ] **Next.js 16 Cache Components** (`cacheComponents`) for the blog index, which is currently fully dynamic because it reads `searchParams` for the tag filter — wrap the filtered list in Suspense and keep the shell static.
- [ ] **ISR + on-demand revalidation** (`revalidateTag` from a deploy hook) so publishing a post does not require a full rebuild.
- [ ] **React 19 `<ViewTransition />`** page transitions (with `view-transition-name`) so a blog card morphs into the post — replacing the "Page Transitions" item that would otherwise need Framer Motion plumbing.
- [ ] **PWA** with [Serwist](https://serwist.pages.dev/) (`@serwist/next`): manifest, offline shell, precached fonts.
- [ ] **AVIF** in `images.formats`, explicit `sizes` on every `next/image`, and blur placeholders.
- [ ] **Vercel Speed Insights** + Web Vitals reporting to catch regressions in the wild.

### 🧪 Quality & DX

- [ ] **Zero tests today** — add [Vitest](https://vitest.dev/) + React Testing Library for components, and [Playwright](https://playwright.dev/) E2E covering both locales, the tag filter and the 404 path.
- [ ] **CI** (GitHub Actions): Biome, `tsc --noEmit`, unit + E2E tests, and a Lighthouse budget gate on every PR.
- [ ] **axe-core** accessibility audit inside the Playwright run.
- [ ] **Enable Biome's `a11y` and `suspicious` lint groups** and fix what they surface.
- [ ] **Typed translations**: declare `AppConfig` messages for next-intl so `t("...")` keys are checked at compile time, and wire up the `next-intl-swc-plugin-extractor` already pinned in `pnpm-workspace.yaml`.
- [ ] **Type-safe env** with `@t3-oss/env-nextjs` (or zod) covering `NEXT_PUBLIC_SITE_URL`, which is currently read untyped in `lib/site.ts`.
- [ ] **Encode tag query params**: `href={`/blog?tag=${encodeURIComponent(tag)}`}` in `BlogTagFilter.tsx` and `PostTags.tsx` — tags contain spaces today.
- [ ] **Fix the dark-mode flash (FOUC)**: `ThemeContext` initializes to `"dark"` before the effect corrects it, so light-theme users see a flash. Add a blocking inline script that reads `localStorage` before paint.

### 🔒 Hardening

- [ ] **Security headers** beyond HSTS: `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` in `next.config.ts`.
- [ ] **Remove unused data**: `experiencesData` in `lib/data.ts` (plus its icon imports) is not rendered anywhere — either build the Experience section or delete it.
- [ ] **Remove unused translation keys**: `Projects.*.title` is never read (titles come from `lib/data.ts`).

### 👥 Community & Growth

- [ ] **Comments** via [Giscus](https://giscus.app/) (GitHub Discussions) — no backend, no spam pipeline.
- [ ] **Newsletter** with React Email + Resend and double opt-in (the footer already credits Resend).
- [ ] **Global blog search**: [Pagefind](https://pagefind.app/) for build-time static search (zero runtime cost) or [Orama](https://orama.com/) / Fuse.js if it must be client-only.
- [ ] **Launch Udemy courses** on frontend development and cross-link them from the blog.
- [ ] **Regular blogging cadence**: industry insights, React/Next.js tutorials and career advice.

---

Built with ❤️ by [Bilgin Erdem](https://github.com/bbilginerdem)
