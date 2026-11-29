---

name: portfolio-update
description: Update this bilingual Next.js portfolio end to end and finish authorized work gracefully. Use for portfolio content, UI, metadata, bug fixes, linting, builds, browser checks, commits, and pushes, including English/Turkish MDX blog posts. Require complete discovery, passing checks, rendered UI verification, and automatic commit/push of production-ready changes with safety gates.
---

# Portfolio Update

## Finish Line

Treat the task as complete only when every affected surface is updated, automated checks pass, the changed UI works in a browser, and any automatic commit and push are verified. Never confuse a successful build or push with a successful deployment.

## 1. Establish Scope

- Read `AGENTS.md` files when present, `package.json`, `README.md`, and the files relevant to the request.
- Inspect `git status`, the current branch, recent commits, and configured remotes before editing.
- Use a task list for work with three or more steps.
- Preserve unrelated work. Never reset, clean, restore, stash, amend, force-push, or discard changes without explicit authorization.
- Identify every affected route, component, translation, content file, metadata source, sitemap entry, and homepage listing before choosing an edit.

## 2. Update All Affected Surfaces

- Follow existing conventions instead of introducing a parallel content or styling system.
- Keep English and Turkish behavior, navigation, metadata, and content in sync.
- For normal bilingual blog posts, add matching files under `content/blog/en/` and `content/blog/tr/`; listings, tags, static routes, and sitemap entries are discovered automatically.
- Update shared files only when the feature requires it. Do not add RSS, feeds, image pipelines, tests, or abstractions merely because they appear on the roadmap.
- Preserve the hiring-focused purpose: clear value, credible proof, accessible calls to action, and strong mobile behavior.
- Prefer solid colors. Do not add decorative gradients unless requested.

## 3. Blog Content Rules

- Use the same lowercase hyphenated slug in both locales.
- Supply `title`, `publishDate`, `author`, `excerpt`, `readingTime`, translated `tags`, `category`, and useful SEO metadata.
- Pin publication timestamps to UTC and keep translation dates aligned.
- Estimate reading time from the finished article rather than copying another post.
- Verify news against primary sources. Record real publication dates, affected versions, availability, and caveats; never present old announcements as new.
- Distinguish vendor claims from independently verified results and federal requirements from general recommendations.
- Write original, specific prose in each language. Avoid generic AI-style introductions, filler, repeated conclusions, and literal translationese.
- Link claims to credible sources. Keep security writing defensive; do not add weaponized requests, payloads, or destructive commands.

## 4. Verify Before Publication

Run these from the repository root:

```bash
pnpm lint
pnpm exec biome check . --css-parse-tailwind-directives=true
pnpm exec tsc --noEmit
pnpm build
git diff --check
```

`pnpm lint` applies fixes, so inspect the resulting diff. Stop on errors and fix the underlying cause. Do not bypass hooks, disable rules, or hide failures to make the checks green.

Start the development server and use the `in-app-browser` skill to inspect the actual rendered result. Check:

- the changed route and its English/Turkish counterparts;
- desktop and mobile layouts;
- light and dark themes;
- navigation, locale switching, interactive controls, and browser console errors;
- blog cards, article typography, code blocks, tags, sharing, canonical links, and sitemap discovery when relevant.

If the UI cannot be inspected, state that clearly and do not claim visual verification. Under this skill, do not push unverified UI changes.

## 5. Automatic Publication Gate

- Commit and push automatically when every affected surface is updated, all checks pass, rendered UI is verified, and no unresolved blockers remain.
- Do not commit or push when checks fail, UI verification is incomplete, or unrelated work would be included.
- Treat an explicit request to defer publication as an override.
- Never force-push, amend published commits, skip hooks, or bypass signing.

Before committing:

1. Review `git status`, `git diff`, and `git log` for style and scope.
2. Inspect every staged file for secrets, credentials, private data, generated artifacts, and unrelated changes.
3. Stage exact intended paths, never broad `git add -A` or `git add .` by default.
4. Create a new commit with a concise message explaining the change and its purpose.
5. Confirm the commit and working-tree state.

Before pushing:

1. Confirm the current branch and upstream.
2. Push normally; use `-u` only when establishing a missing upstream.
3. Never force-push or bypass signing and hooks.
4. Compare local `HEAD` with the remote branch after the push.

If a hook fails, fix the issue and create a new commit. If a push is rejected or credentials are unavailable, report the blocker without destructive recovery.

## 6. Verify Delivery and Report

- If the user expects a live update, read the production URL from `lib/site.ts` and verify the deployed page with an HTTP request after deployment has had time to propagate. Repository configuration alone does not prove deployment.
- Report changed files or routes, checks performed, UI viewports tested, commit hash, branch, and push status.
- Mention any warning, unverified area, rejected push, or pending deployment directly.
- Keep the final response to one or two concise sentences unless the user asks for detail.
