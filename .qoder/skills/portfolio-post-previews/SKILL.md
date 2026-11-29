---

name: portfolio-post-previews
description: Create, update, and validate blog cover images and localized Open Graph previews for this bilingual Next.js portfolio. Use when adding or editing MDX posts, image/imageAlt frontmatter, PostCover fallbacks, or opengraph-image.tsx. Automatically commit and push only after all preview and production checks pass.
---

# Portfolio Post Previews

## Workflow

1. Read the target MDX files under `content/blog/en/` and `content/blog/tr/`, plus `lib/types.ts`, `components/blog/PostCover.tsx`, and `app/[locale]/blog/[slug]/opengraph-image.tsx`.
2. Keep the same slug and publication dates across locales. Translate `imageAlt`; reuse text-free artwork across locales.
3. Use the built-in `PostCover` fallback when no custom artwork is needed. Every post must still have a visible cover.
4. Add custom artwork only when it improves recognition or supports the article. Do not generate decorative images merely to fill the field.
5. Validate the card, article hero, generated `og:image` URL, and both locales before finishing.

## Custom Cover Assets

- Invoke the `imagegen` skill for new raster artwork.
- Save optimized WebP or AVIF files under `public/images/blog/`.
- Use a 1600×900 source when possible and preserve a 16:9 crop.
- Use `/images/blog/<slug>.webp` in frontmatter. Use `<slug>-en.webp` and `<slug>-tr.webp` only when text is baked into the artwork.
- Add `image` and meaningful, localized `imageAlt` fields to both MDX files.
- Keep titles and critical details out of the artwork unless the asset is locale-specific.
- Avoid decorative gradients. Prefer solid backgrounds, strong contrast, and uncluttered focal subjects.

## Brand Prompt Template

Use this as the starting point for `imagegen`, then adapt the subject to the article:

> Create a 1600×900 editorial cover for a frontend and product development blog. Solid dark charcoal background (#191814), warm off-white typography (#F4F0E7), restrained burnt-orange accent (#FF7047), subtle off-white border, and one clear focal subject related to the article. No gradients, no logos, no embedded text, no watermarks. Leave generous negative space and keep the composition readable at small card sizes.

## Open Graph Images

- Keep `app/[locale]/blog/[slug]/opengraph-image.tsx` as the single source for post OG images.
- Preserve the 1200×630 canvas, solid brand palette, localized category/title, and locale badge.
- Do not add static per-post OG files unless replacing the dynamic system deliberately.
- Verify long English and Turkish titles do not overflow. Adjust truncation or font sizing in the shared renderer rather than individual posts.
- Read the rendered page's `og:image` metadata and request that URL directly to confirm a PNG response.

## Validation

Run from the repository root:

```bash
pnpm lint
pnpm exec biome check . --css-parse-tailwind-directives=true
pnpm exec tsc --noEmit
pnpm build
git diff --check
```

Inspect `/en`, `/tr`, `/en/blog`, `/tr/blog`, and at least one article in each locale at mobile and desktop widths. Check light/dark themes, image cropping, alt text, console errors, and the OG image response.

## Publication

- Follow the `portfolio-update` automatic publication gate after every preview check passes.
- Stage only preview-related files and any directly required shared changes.
- Exclude unrelated posts, local reports, credentials, and generated artifacts.
- Commit with a message explaining the preview improvement, push the current branch normally, and verify local `HEAD` matches the remote.
- Do not publish when checks fail, rendered verification is incomplete, or the diff contains unrelated work.
