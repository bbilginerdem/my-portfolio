# AGENTS.md

Bilingual (English/Turkish) portfolio and blog built with Next.js 16, React 19, Tailwind CSS v4 and MDX. Start here, then read the doc that matches your task.

## Read first

| Task                                                              | Read                     |
| ----------------------------------------------------------------- | ------------------------ |
| Anything (architecture, routes, data, SEO, security, conventions) | [`SPEC.md`](SPEC.md)     |
| Any visual or UI change                                           | [`DESIGN.md`](DESIGN.md) |
| Writing or editing a blog post, cover image or share image        | [`BLOG.md`](BLOG.md)     |

These docs are the source of truth. If your change makes one of them inaccurate, update it in the same commit.

## Skills

Two project skills in `.qoder/skills/` wrap the docs with a step-by-step workflow and publish gates:

- `portfolio-update` — any content, UI, metadata or bug-fix change, including bilingual posts.
- `portfolio-post-previews` — generated covers, custom cover artwork and Open Graph images.

## Commands

```bash
pnpm install            # pnpm 12 (see packageManager)
pnpm dev                # http://localhost:3000
pnpm lint:check         # Biome, no writes
pnpm lint               # Biome with fixes
pnpm exec tsc --noEmit  # type check
pnpm build              # must finish with no warnings
```

## Rules that matter most

- Keep English and Turkish in sync: every UI string goes into both `messages/en.json` and `messages/tr.json`; every post exists in `content/blog/en/` and `content/blog/tr/` with the same slug.
- Use the design tokens from `DESIGN.md`; check both themes, both locales and phone widths from 320 px.
- Verify changed pages in a browser before calling the work done; a passing build is not enough.
- Blog facts come from primary sources, with real dates and a Sources list (`BLOG.md` §2).
- Build blog file paths inline in `lib/blog.ts` (see `SPEC.md` → Blog loader rules).
- Do not add dependencies, third-party scripts or remote images without need; the CSP and `next/image` config block most of them.
- Text files use LF line endings (`.gitattributes`); Biome fails on CRLF.

## Git

- Commit finished work with a clear message and push it; this repo does not use pull requests.
- Stage exact paths. `.qoder/` is git-ignored, but its two skill files are tracked: stage edits to them with `git add -u -- .qoder/skills`.
- Never force-push, amend published commits or skip hooks.
