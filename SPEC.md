# SPEC.md — Product and technical spec for agents

What this site is, how it is built, and the rules that keep it working. Pair with `DESIGN.md` (visual system) and `BLOG.md` (writing posts and cover images).

## Product

A bilingual (English / Turkish) personal portfolio and blog for a freelance frontend and product developer.

**Goals, in priority order**

1. Turn visitors into conversations: clear services, proof (projects with outcomes, experience), and one primary call to action, "Start a project" → `/#contact` (email).
2. Grow the blog audience: fast, well-structured, well-linked posts in both languages.

**Non-goals**: no CMS, no database, no contact-form backend, no comments, no newsletter, no auth. Content lives in the repo.

## Stack

| Layer           | Choice                                                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Framework       | Next.js 16 App Router, Turbopack, React 19                                                                                   |
| Language        | TypeScript 7 (`strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`)                                                  |
| Styling         | Tailwind CSS v4 + `@tailwindcss/typography`; tokens in `app/globals.css`                                                     |
| i18n            | `next-intl` 4, locales `en` (default) and `tr`, always prefixed                                                              |
| Content         | MDX in `content/blog/{en,tr}/`, `gray-matter` frontmatter, `next-mdx-remote/rsc`, `remark-gfm`, Shiki (`github-dark-dimmed`) |
| UI libs         | `lucide-react`, `sonner` (toasts), `react-intersection-observer`, `clsx` + `tailwind-merge` (`cn`)                           |
| Lint/format     | Biome 2.6.10 (pinned devDependency; config in `biome.json`)                                                                  |
| Package manager | pnpm 12 (`packageManager` field); `pnpm-workspace.yaml` holds build allow-list, release-age exclusions and overrides         |
| Hosting         | Vercel; `@vercel/analytics` renders only when `VERCEL=1`                                                                     |

## Routes

| Path                                    | File                                | Rendering | Notes                                                                                    |
| --------------------------------------- | ----------------------------------- | --------- | ---------------------------------------------------------------------------------------- |
| `/`                                     | `proxy.ts`                          | —         | `next-intl` middleware redirects to `/en` or `/tr`                                       |
| `/[locale]`                             | `app/[locale]/page.tsx`             | SSG       | Intro, Projects, About, Skills, latest 3 posts, Contact; `Person` JSON-LD                |
| `/[locale]/blog`                        | `app/[locale]/blog/page.tsx`        | Dynamic   | `?tag=` filter reads `searchParams`                                                      |
| `/[locale]/blog/[slug]`                 | `app/[locale]/blog/[slug]/page.tsx` | SSG       | `generateStaticParams` per locale, `dynamicParams = false` → unknown slugs are real 404s |
| `/[locale]/blog/[slug]/opengraph-image` | `opengraph-image.tsx`               | Dynamic   | 1200×630 PNG per post and locale                                                         |
| `/sitemap.xml`                          | `app/sitemap.ts`                    | Static    | Both locales, hreflang alternates, posts only listed for locales that have them          |
| `/robots.txt`                           | `app/robots.ts`                     | Static    | Allow all, points to sitemap                                                             |
| 404                                     | `app/[locale]/not-found.tsx`        | —         | Localized                                                                                |

### Discovery routes

| Path                        | File                                    | Rendering | Notes                                                |
| --------------------------- | --------------------------------------- | --------- | ---------------------------------------------------- |
| `/feeds/[locale]/rss.xml`   | `app/feeds/[locale]/rss.xml/route.ts`   | SSG       | Localized RSS 2.0 feed                               |
| `/feeds/[locale]/atom.xml`  | `app/feeds/[locale]/atom.xml/route.ts`  | SSG       | Localized Atom feed                                  |
| `/feeds/[locale]/feed.json` | `app/feeds/[locale]/feed.json/route.ts` | SSG       | JSON Feed 1.1                                        |
| `/search-index/[locale]`    | `app/search-index/[locale]/route.ts`    | SSG       | Weighted full-text term index for the blog search UI |

Feed and search-index handlers use `generateStaticParams`, `dynamicParams = false` and `dynamic = "force-static"`; they bypass the locale middleware because their root paths are not `/en/*` or `/tr/*`.

`app/[locale]/layout.tsx` is the root layout: fonts, theme script, metadata (canonical, `en`/`tr`/`x-default` alternates, OpenGraph with `/images/pp.jpg`), providers, header, footer, toaster, floating toggles.

## Data sources

| Data             | Where                                  | Notes                                                                                                                                               |
| ---------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI strings       | `messages/en.json`, `messages/tr.json` | Key sets must stay identical                                                                                                                        |
| Nav links        | `lib/data.ts` → `links`                | `name` doubles as the active-section id and the `Navigation.*` message key                                                                          |
| Projects         | `lib/data.ts` → `projectsData`         | Copy lives in `messages.*.Projects["<title>"]` (category, description, outcome); cover images imported statically from `public/images/*-cover.webp` |
| Skills           | `lib/data.ts` → `skillGroups`          | Group labels in `messages.*.Skills.groups`                                                                                                          |
| Blog posts       | `content/blog/{en,tr}/<slug>.mdx`      | Loaded by `lib/blog.ts`; see `BLOG.md`                                                                                                              |
| Site URL / owner | `lib/site.ts`                          | `NEXT_PUBLIC_SITE_URL` (default `https://behzatbilgin.com`), `SITE_OWNER`                                                                           |

### Blog loader rules (`lib/blog.ts`)

- Slugs and locales must match `^[a-z0-9]+(?:-[a-z0-9]+)*$`; anything else returns `null`/`[]`. This blocks path traversal from URL params.
- File paths are built **inline** as `path.join(process.cwd(), "content", "blog", locale, …)`. Do not move path construction into a helper that returns the path: Turbopack then loses track of the directory and traces the entire project into the server bundle.
- `getAllPosts(locale)` drops posts without `publishDate` and sorts newest first.
- The header "new posts" badge counts English posts published in the last 7 days (`lib/content.ts`, `isNewContent`).

## Client behaviour

- **Theme**: `dark` class on `<html>`. `ThemeScript` (in `<head>`) sets it before paint from `localStorage.theme` or `prefers-color-scheme`, and renders only during SSR and hydration to avoid React's client-rendered-script warning. `ThemeContext` uses `useSyncExternalStore` and follows system changes while no preference is stored.
- **Locale switch**: `LanguageSwitch` calls `router.replace(pathname, { locale })`; stays on the same page.
- **Active section**: `useSectionInView` + `ActiveSectionContext`; clicks suppress scroll updates for 1 s.
- **Blog search**: `BlogExplorer` fetches the static `/search-index/[locale]` term index, requires every query token to match, ranks title/tags/category above body text, combines with the active tag, and keeps `?q=` shareable via `history.replaceState`.
- **Feed discovery**: every localized page advertises RSS, Atom and JSON Feed through `alternates.types`; the blog index also renders visible feed links.
- **Navigation progress**: `NextProgressBar` starts on same-origin link clicks and completes when the route key changes; renders a `div role="progressbar"`.
- **Mobile header**: below `lg`, language and theme toggles sit in the header next to the menu button; at `lg+` they float bottom-right.
- **Share**: Web Share API → clipboard → manual-copy dialog (all strings localized, URL inserted with `textContent`).

## SEO

- Per-page `generateMetadata` with canonical URL and language alternates; post pages only list locales where the post exists.
- Post metadata uses `seo.metaDescription` when present, else `excerpt`; OpenGraph type `article` with published/modified times.
- OG images are generated per post (`opengraph-image.tsx`); do not add static per-post OG files.
- JSON-LD is emitted as a graph: `Person` + `WebSite` (`SearchAction`) on the home page, `BreadcrumbList` on the blog index, and `Person` + `BlogPosting` + `BreadcrumbList` on posts. Serialize it through `serializeJsonLd` so content cannot close the script element.
- RSS 2.0, Atom and JSON Feed 1.1 are generated statically per locale. Feed links are advertised in metadata and on the blog index.
- The blog search index is generated statically from titles, tags, categories, excerpts and MDX bodies; no runtime search service or third-party script is used.
- Sitemap and robots are generated; never hand-edit XML.

## Security

`next.config.ts` sends on every route: HSTS (preload), CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, mic, geolocation, topics off), `X-Frame-Options: DENY`.

CSP highlights: `default-src 'self'`; scripts from self, inline and `va.vercel-scripts.com` (`'unsafe-eval'` only in development); images from self, `data:`, `blob:` and any `https:`; `connect-src` limited to Vercel analytics; `frame-ancestors 'none'`; `object-src 'none'`.

Implications for agents:

- New third-party scripts, fonts, iframes or fetch targets need a CSP change; prefer not adding them.
- `next/image` has no `remotePatterns`; post and project images must live in `public/`.
- The site cannot be framed (iframes to it fail, including in tests).

## Commands and quality gates

```bash
pnpm dev                # local dev server (http://localhost:3000)
pnpm lint               # biome check --write (pinned Biome, applies safe fixes)
pnpm lint:check         # biome check, no writes (use in CI)
pnpm exec tsc --noEmit  # type check
pnpm build              # production build; must finish with no warnings
```

A change is done when all four pass and the affected pages were checked in a browser: both locales, both themes, phone widths (320–430 px) and desktop. See the checklists in `DESIGN.md` and `BLOG.md`.

## Repository conventions

- **Line endings**: LF everywhere, enforced by `.gitattributes` (Biome fails on CRLF).
- **Ignored**: build output, caches, logs, env files (`.env.example` allowed), editor/OS junk, AI tool folders (`.claude/`, `.qodo/`, `.qoder/`; the two existing `.qoder/skills/*` files remain tracked).
- **Dependencies**: remove anything unused; build/type tooling goes in `devDependencies`. After changing deps run `pnpm install` and commit the lockfile.
- **Translations**: any new UI string goes into both `messages` files under the same key.
- **Dead code**: before deleting, search for imports, dynamic imports, string references (message keys, asset paths), scripts and docs.

## File map

```
app/[locale]/            routes, root layout, loading, 404
app/feeds/[locale]/     static RSS, Atom and JSON Feed route handlers
app/search-index/       static per-locale full-text term index
app/sitemap.ts, robots.ts
components/home/         page sections (Intro, Projects/Project, About, Skills, Blogs, Contact)
components/blog/         BlogCard, BlogExplorer, PostCover, PostTags, BlogTagFilter, ShareButton
components/layout/       Header, Footer, ThemeScript, ThemeSwitch, LanguageSwitch, PageBackdrop
components/seo/          JsonLd
components/ui/           SectionHeader, MyButton, NextProgressBar, Icons
context/                 ThemeContext, ActiveSectionContextProvider
i18n/                    routing, navigation (Link, usePathname, useRouter), request config
lib/                     blog loader, feeds, search, structured data, content helpers, static data, types, utils, site config
messages/                en.json, tr.json
content/blog/{en,tr}/    MDX posts
public/images/           portrait (pp.webp, pp.jpg for OG) and project covers
proxy.ts                 locale middleware
```
