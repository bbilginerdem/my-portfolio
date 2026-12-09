# BLOG.md — Writing posts and making their images (for agents)

How to add a post to the bilingual blog, end to end: research, writing in both languages, frontmatter, cover images, share images and verification. Visual rules live in `DESIGN.md`; architecture in `SPEC.md`.

## 1. Workflow at a glance

1. Pick a topic that is **new this week** and relevant to frontend, product or AI-assisted development.
2. Research it from **primary sources** (vendor docs, official blogs, changelogs, advisories). Record exact dates, versions, prices and limits.
3. Write the English post, then write the Turkish post as original Turkish prose (not a literal translation).
4. Add frontmatter to both files with the same slug.
5. Decide on the cover: the generated cover (default) or custom artwork (§6).
6. Run the checks in §8, look at the result in a browser, then commit and push.

Adding the two `.mdx` files is all it takes to publish: the listing, tag filter, static search index, RSS/Atom/JSON feeds, sitemap, static routes, share image and "new post" badge pick them up automatically.

## 2. Research and sourcing standards

- Verify every factual claim against a primary source. Secondary coverage is a lead, not a citation.
- Record **real** publication dates. Never present an old announcement as new.
- Separate what a vendor claims from what is independently verified. Say "the vendor reports…" when only the vendor says it.
- When sources disagree (for example docs say "beta" and the launch post does not), say so in the post.
- If a primary source cannot be loaded, leave the claim out rather than citing a secondary page.
- Security topics stay defensive: affected versions, detection, patching. No working exploits, payloads or destructive commands.
- End every news post with a **Sources** list of the primary links used.

## 3. Writing style

- Open with the concrete event and why it matters to a builder, in two or three short paragraphs. No generic "In today's fast-paced world" introductions.
- Short sections with plain, specific headings. One idea per section, so each section still makes sense on its own.
- Use tables for specs, limits and comparisons; fenced code blocks (with a language) for commands and config.
- Close with something actionable (a checklist, decision guide or "what to do this week"), then **Caveats**, then **Sources**.
- No filler, no repeated conclusions, no hype words. Prefer numbers and dates to adjectives.
- Length: 1,200–2,000 words for news analysis; longer only for reference guides.
- The author's name appears only in frontmatter. Do not sign posts in the body.

### Turkish version

- Write natural Turkish for a developer audience; keep established English technical terms where Turkish developers use them (frontend, MCP, token, commit), and add the English term in parentheses on first use of a translated concept.
- Turkish number formatting: `1.024`, `0,75 dolar`, `%10`.
- Translate headings, table headers, alt text, tags and category; keep code, commands, product names and URLs unchanged.

## 4. Files and frontmatter

Create both files with the **same lowercase, hyphenated slug**:

```
content/blog/en/<slug>.mdx
content/blog/tr/<slug>.mdx
```

```mdx
---
title: "Specific, concrete title"
publishDate: "2026-12-02T09:00:00Z" # ISO 8601, UTC, this locale's real publish time
author: "Behzat Bilgin Erdem"
excerpt: "One or two sentences that say what the reader will learn. Used on cards and as the fallback meta description."
readingTime: 8 # minutes, computed (see below)
tags:
  - AI
  - Agents
category: "Technology"
seo: # optional but expected for news posts
  metaDescription: "≤ 160 characters, specific."
  keywords:
    - keyword one
    - keyword two
image: "/images/blog/<slug>.webp" # optional — omit to use the generated cover
imageAlt: "Describe the artwork" # required when image is set; translate per locale
lastModified: "2026-12-05T10:00:00Z" # optional — set when a post is materially updated
---

# Same title as frontmatter

First paragraph…
```

Notes:

- The `# Title` line is conventional but **not rendered** (the renderer hides `h1`; the page title comes from frontmatter). Start real sections at `##`.
- `publishDate`: when both languages ship together, use the same timestamp. When a translation ships later, give it its own real publish time (existing Turkish posts do this).
- Posts without `publishDate` are hidden.
- `readingTime`: words ÷ 220, rounded up:

  ```bash
  node -e 'const s=require("fs").readFileSync(process.argv[1],"utf8").split(/^---$/m).slice(2).join("");console.log(Math.ceil(s.split(/\s+/).filter(Boolean).length/220))' content/blog/en/<slug>.mdx
  ```

### Categories (use exactly these)

| English       | Turkish            |
| ------------- | ------------------ |
| Technology    | Teknoloji          |
| Cybersecurity | Siber Güvenlik     |
| Design        | Tasarım            |
| Career        | Kariyer            |
| Development   | Yazılım Geliştirme |

### Tags

Three to five per post, in the same order in both languages. Reuse existing tags so the filter stays small:

| English             | Turkish               |     | English             | Turkish             |
| ------------------- | --------------------- | --- | ------------------- | ------------------- |
| AI                  | Yapay Zeka            |     | Local LLM           | Yerel LLM           |
| Agents              | Ajanlar               |     | MCP                 | MCP                 |
| Accessibility       | Erişilebilirlik       |     | Next.js             | Next.js             |
| Active Exploitation | Aktif Sömürü          |     | Open Source         | Açık Kaynak         |
| AWS                 | AWS                   |     | Portfolio           | Portfolyo           |
| CSS                 | CSS                   |     | Quantization        | Kuantizasyon        |
| Data Centers        | Veri Merkezleri       |     | React               | React               |
| Data Engineering    | Veri Mühendisliği     |     | Research            | Araştırma           |
| DevOps              | DevOps                |     | Reverse Engineering | Tersine Mühendislik |
| Developer Tools     | Geliştirici Araçları  |     | SEO                 | SEO                 |
| Development         | Yazılım Geliştirme    |     | Security            | Güvenlik            |
| Frontend            | Frontend              |     | State Management    | Durum Yönetimi      |
| Future Tech         | Gelecek Teknolojileri |     | Storage             | Depolama            |
| Game Development    | Oyun Geliştirme       |     | Tailwind CSS        | Tailwind CSS        |
| Hardware            | Donanım               |     | Testing             | Test                |
| Interview           | Mülakat               |     | TypeScript          | TypeScript          |
| Legal Tech          | Hukuk Teknolojileri   |     | Web Platform        | Web Platformu       |
|                     |                       |     | Web Scraping        | Web Kazıma          |

## 5. MDX rules

- GFM is on: tables, task lists, strikethrough, autolinks.
- Code blocks are highlighted by Shiki at build time; always set the language (`bash`, `ts`, `tsx`, `html`, `json`, `yaml`…).
- `{` and `<` in prose are parsed as JSX. Put them in inline code (`` `{query}` ``, `` `<a href>` ``) or a code block.
- No raw HTML, imports or custom components in posts; plain Markdown keeps both locales easy to maintain.
- Links: absolute `https://` URLs for external sources; internal links as `/en/blog/<slug>` or `/tr/blog/<slug>`.
- Wide tables scroll horizontally on phones. Keep them to about five columns.

## 6. Cover images

Every post shows a 16:9 cover on the home page, the blog index and the article page. There are two ways to get one.

### 6a. Generated cover (default — used by every current post)

When frontmatter has no `image`, `components/blog/PostCover.tsx` draws a **deterministic, text-free SVG** from the post slug. Nothing to create or commit.

How it works:

1. **Seed**: the slug is hashed with FNV-1a and fed to a mulberry32 PRNG (`createRandom`). The same slug always gives the same art, on the server and in the browser, and in both locales.
2. **Composition**: the first random number picks one of four layouts:

   | Layout | What it draws                                                                                 |
   | ------ | --------------------------------------------------------------------------------------------- |
   | Rings  | 4–6 concentric circles at a seeded centre; the second-largest ring and a small core in orange |
   | Bars   | 7 vertical bars of seeded heights; one in orange, the rest paper at 14–26% opacity            |
   | Matrix | 8 × 6 dot grid; ~12% of dots large orange, ~6% large indigo, the rest small paper dots        |
   | Orbit  | Orange "sun", a tilted paper orbit with a moon at a seeded angle, and an indigo ellipse       |

3. **Canvas**: `viewBox="0 0 320 180"`, `preserveAspectRatio="xMidYMid slice"`, charcoal `#191814` background. Art sits in the right part of the frame (x ≥ ~140) so the bottom-left stays clear.
4. **Frame and label**: an inset hairline border (`border-white/10`) and, bottom-left, a short orange bar plus the **category** in small uppercase. No title, no author name, no monogram; the card and article header already show those.
5. **Palette**: paper `#f4f0e7`, orange `#ff7047`, indigo `#818cf8` on charcoal. These fixed colours keep covers identical in light and dark themes.

Rules when editing the generator:

- **Changing the `compositions` array (order or length) or the order of `random()` calls reshuffles every existing cover.** Do it only deliberately, and check the whole blog index afterwards.
- Renaming a slug changes that post's art (and its URL); avoid renaming published posts.
- Round computed coordinates with `round()` so server and client output match exactly (no hydration mismatch).
- Use value-based React keys (radius, x position, `row-col`), not array indexes; Biome rejects index keys.
- Keep the art text-free and decorative (`aria-hidden="true"`).

To preview which layout a slug gets without running the app:

```bash
node -e 'let h=2166136261;for(const c of process.argv[1])h=Math.imul(h^c.charCodeAt(0),16777619);let s=h>>>0;s=(s+0x6d2b79f5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;const r=((t^(t>>>14))>>>0)/4294967296;console.log(["Rings","Bars","Matrix","Orbit"][Math.floor(r*4)])' <slug>
```

If two neighbouring posts on the index get the same layout and look too similar, that is acceptable; do not rename slugs to change it.

### 6b. Custom artwork (only when it adds something)

Use a custom image only when it helps a reader recognise the post (a product screenshot, a diagram, a real photo you have rights to). Decorative stock art is not a reason.

- **File**: `public/images/blog/<slug>.webp` (or `.avif`), **1600 × 900** source, 16:9, ideally under 200 KB.
- **Text-free** artwork is shared by both locales. Only when text is baked in, make `<slug>-en.webp` and `<slug>-tr.webp`.
- **Frontmatter** in both files: `image: "/images/blog/<slug>.webp"` and a translated, meaningful `imageAlt`.
- Images must be local; `next/image` has no remote hosts configured.
- With a custom image, the cover shows only the image (no category label), so keep the subject readable at card size (~350 px wide).
- No logos, trademarks, screenshots of others' products without a clear editorial reason, or likenesses of real people. Use only assets you have the right to publish.

**Prompt template for image generation tools** (adapt the subject line):

> Create a 1600×900 editorial cover for a frontend and product development blog. Solid dark charcoal background (#191814), warm off-white elements (#F4F0E7), one restrained burnt-orange accent (#FF7047), an optional muted indigo (#818CF8). One clear, simple focal subject related to: **<topic>**. Flat, geometric, minimal; generous negative space on the left; readable when shown 350 px wide. No gradients, no text, no logos, no watermarks, no people.

After generating: convert to WebP, check the file size, view it on the blog index at phone width and on the article page, in both themes.

## 7. Share (Open Graph) images

Generated per post and locale by `app/[locale]/blog/[slug]/opengraph-image.tsx`. Nothing to create.

- 1200 × 630 PNG, charcoal background.
- Top: "BE" tile (left) and locale badge `EN`/`TR` (right). The owner's name is intentionally not shown.
- Middle: category in orange caps, then the title (titles longer than 104 characters are truncated; font size drops from 66 to 54 px past 72 characters).
- Bottom: "Field notes" / "Saha notları" and an orange bar.

If a long title looks cramped, fix the shared renderer (truncation or sizes), never an individual post. Do not add static per-post OG files.

## 8. Checklist before publishing

```bash
pnpm lint:check
pnpm exec tsc --noEmit
pnpm build            # both new paths must appear under /[locale]/blog/[slug]; no warnings
git diff --check
```

Then, with `pnpm dev`, check:

- [ ] `/en/blog/<slug>` and `/tr/blog/<slug>` render; tables and code blocks look right.
- [ ] The post appears first on `/en/blog`, `/tr/blog` and in the home page "latest" section.
- [ ] Cover looks right on the card and the article page, light and dark.
- [ ] No horizontal scroll at 320 and 390 px (`document.documentElement.scrollWidth === clientWidth`).
- [ ] The page's `og:image` URL returns `200 image/png`.
- [ ] Tag links filter correctly; new tags exist in both languages.
- [ ] The post appears in both locale feeds and can be found by a distinctive title or body term in blog search.
- [ ] Every number, date and price matches the cited source; the Sources list is complete.

Commit the two `.mdx` files (and any image) with a message that names the topic, then push.
