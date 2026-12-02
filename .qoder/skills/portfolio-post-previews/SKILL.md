---

name: portfolio-post-previews
description: Create, update, and validate blog cover images and localized Open Graph previews for this bilingual Next.js portfolio. Use when adding or editing MDX posts, image/imageAlt frontmatter, the generated PostCover art, or opengraph-image.tsx. Automatically commit and push only after all preview and production checks pass.
---

# Portfolio Post Previews

## Source of Truth

`BLOG.md` §6 (cover images) and §7 (share images) define how previews work, including the generated-cover algorithm, custom artwork specs, the image-generation prompt template, and the OG layout. `DESIGN.md` defines the brand palette. Read both before changing anything; this skill adds the workflow and gates. If your change makes those docs inaccurate, update them in the same commit.

## Workflow

1. Read `BLOG.md` §4–8 and the "Fixed brand colours" in `DESIGN.md`, then the target MDX files under `content/blog/en/` and `content/blog/tr/`, plus `lib/types.ts`, `components/blog/PostCover.tsx`, and `app/[locale]/blog/[slug]/opengraph-image.tsx`.
2. Keep the same slug across locales; set `publishDate` per `BLOG.md` §4. Translate `imageAlt`; reuse text-free artwork across locales.
3. Default to the **generated cover** (no `image` in frontmatter). It is deterministic per slug, text-free, and needs no files. Preview which layout a slug gets with the command in `BLOG.md` §6a.
4. Add custom artwork only when it improves recognition or supports the article (`BLOG.md` §6b). Do not generate decorative images merely to fill the field.
5. Validate the card, article hero, generated `og:image` URL, and both locales before finishing.

## Editing the Generated Cover

- Changing the `compositions` array or the order of `random()` calls reshuffles every existing cover; do it only deliberately and review the whole blog index afterwards.
- Round computed SVG values, use value-based React keys, keep the art text-free and `aria-hidden`.
- Do not add the post title, author name, or "BE" monogram to covers.

## Custom Cover Assets

- Follow the file, size, naming, frontmatter, and rights rules in `BLOG.md` §6b (`public/images/blog/<slug>.webp`, 1600×900, local files only, translated `imageAlt` in both MDX files).
- Generate raster artwork with the `imagegen` skill, starting from the prompt template in `BLOG.md` §6b and adapting only the subject.
- Keep titles and critical details out of the artwork unless the asset is locale-specific (`<slug>-en.webp` / `<slug>-tr.webp`).

## Open Graph Images

- `app/[locale]/blog/[slug]/opengraph-image.tsx` is the single source for post OG images; its layout is described in `BLOG.md` §7. Do not add static per-post OG files.
- The owner's name is intentionally not shown; keep the "BE" tile, locale badge, category, title, and footer.
- Verify long English and Turkish titles do not overflow. Adjust truncation or font sizing in the shared renderer rather than individual posts.
- Read the rendered page's `og:image` metadata and request that URL directly to confirm a `200 image/png` response.

## Validation

Run from the repository root:

```bash
pnpm lint:check
pnpm exec tsc --noEmit
pnpm build
git diff --check
```

Then work through the checklist in `BLOG.md` §8: `/en`, `/tr`, `/en/blog`, `/tr/blog`, and the article in each locale at phone (320–430 px) and desktop widths, light and dark themes, image cropping, alt text, console errors, and the OG image response.

## Publication

- Follow the `portfolio-update` automatic publication gate after every preview check passes.
- Stage only preview-related files and any directly required shared changes.
- Exclude unrelated posts, credentials, and generated artifacts.
- Commit with a message explaining the preview improvement, push the current branch normally, and verify local `HEAD` matches the remote.
- Do not publish when checks fail, rendered verification is incomplete, or the diff contains unrelated work.
