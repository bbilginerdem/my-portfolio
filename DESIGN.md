# DESIGN.md — Visual system for agents

Read this before changing anything visual. It describes the system as it exists in code; when this file and the code disagree, the code wins and this file should be fixed.

Source of truth: `app/globals.css` (tokens, utility classes), `components/` (patterns).

## Character

Editorial, warm, calm. Off-white paper in light mode, near-black ink in dark mode, one burnt-orange accent, a cool indigo secondary, serif display type over a geometric sans. Generous whitespace, few borders, no decoration that does not carry meaning.

**Rules of thumb**

- Prefer solid colours. The only gradient is the blurred hero backdrop in `PageBackdrop`; do not add more.
- One accent per view. Orange (`accent`) is for primary actions, eyebrows and highlights; indigo (`cool-*`) is for hover states, icons, rules and dots.
- Do not repeat the owner's name or the "BE" monogram. The header lockup ("BE" + "Bilgin Erdem") is the brand mark; everything else stays name-free (covers, cards, footer copyright, share images).
- Every change must work in **both themes**, **both locales** (Turkish strings run ~20–30% longer) and from **320 px** wide upward.

## Colour tokens

Defined as CSS variables on `:root` (light) and `.dark`, exposed to Tailwind through `@theme inline`. Always use the Tailwind token (`bg-surface`, `text-muted`, `border-line`…), never raw hex or `gray-*`/`blue-*` utilities, so both themes stay correct.

| Token                                           | Light                 | Dark                  | Use                                                            |
| ----------------------------------------------- | --------------------- | --------------------- | -------------------------------------------------------------- |
| `canvas`                                        | `#f4f1e9`             | `#11110f`             | Page background                                                |
| `surface`                                       | `#fffdf8`             | `#1a1916`             | Cards, header, pills                                           |
| `ink`                                           | `#191814`             | `#f4f0e7`             | Primary text; inverted panels (`bg-ink text-canvas`)           |
| `muted`                                         | `#6d685f`             | `#aaa398`             | Secondary text, meta                                           |
| `line`                                          | ink @ 12%             | paper @ 13%           | Borders, dividers                                              |
| `accent`                                        | `#c83c17`             | `#ff7047`             | Eyebrows, links, highlights                                    |
| `accent-strong`                                 | `#a92f10`             | `#ff8b69`             | Link hover                                                     |
| `accent-button` / `-hover`                      | `#c83c17` / `#a92f10` | `#d4431d` / `#b9380f` | Primary button fill (white text)                               |
| `accent-soft`                                   | `#f8d8ca`             | `#3c251d`             | Tag pills, soft highlights                                     |
| `cool-indigo`                                   | `#4f46e5`             | `#818cf8`             | Hover text/borders, focus ring, icons, rules                   |
| `cool-violet`                                   | `#7c3aed`             | `#a78bfa`             | Backdrop glow only                                             |
| `cool-cyan`                                     | `#0e7490`             | `#22d3ee`             | Backdrop gradient only                                         |
| `panel-accent` / `panel-muted` / `panel-subtle` | —                     | —                     | Text inside inverted `bg-ink` panels (About timeline, Contact) |
| `success`                                       | `#2d7a4b`             | `#83d5a0`             | Availability dot                                               |

**Fixed brand colours** (theme-independent, used where an image must look the same everywhere — post covers and OG images): charcoal `#191814`, paper `#f4f0e7`, orange `#ff7047`, indigo `#818cf8`.

## Typography

| Role                          | Font                           | How                                       |
| ----------------------------- | ------------------------------ | ----------------------------------------- |
| UI and body                   | DM Sans (`font-sans`, default) | `next/font`, variable `--font-dm-sans`    |
| Display and long-form reading | Newsreader (`font-reading`)    | `next/font`, variable `--font-newsreader` |
| Indices, code, coordinates    | system mono (`font-mono`)      | small numerals like `01`, `02`            |

Patterns:

- **Display headings**: `.display-title` (Newsreader, `tracking-[-0.045em]`, `text-balance`). Section `h2`: `text-4xl sm:text-5xl lg:text-6xl`, `leading-[1.02]`. Hero `h1`: `text-[clamp(2.75rem,6.2vw,5.8rem)] leading-[0.92]`.
- **Eyebrows**: `.eyebrow` — `0.7rem`, bold, `tracking-[0.18em]`, uppercase, accent. Inside dark panels use `.panel-eyebrow`.
- **Body**: `text-base sm:text-lg leading-relaxed text-pretty text-muted` for intros; `text-sm` in cards.
- **Article body**: `.blog-content` — Newsreader at `1.0625rem → 1.125rem`, `leading-[1.85]`; headings inside switch back to DM Sans.
- **Article title**: DM Sans bold, `text-[clamp(2rem,8vw,3rem)]`, `tracking-[-0.035em]`.
- Use `clamp()` for any headline that must survive 320 px.

## Layout

- **Container**: `.page-shell` = `max-w-[80rem]`, `px-5 sm:px-8 lg:px-12`. Every top-level section uses it.
- **Vertical rhythm**: `.section-space` = `py-20 sm:py-28 lg:py-32`.
- **Fixed header**: body has `pt-24 sm:pt-28`; sections use `scroll-mt-24`; `html` has `scroll-padding-top: 7rem`.
- **Section header**: `components/ui/SectionHeader.tsx` — `layout="split"` (title left, description right on `lg`) with a mono index (`01`–`04`) and an eyebrow. Home sections are numbered in page order: Projects 01, About 02, Skills 03, Blog 04.
- **Grids**: projects `md:grid-cols-2 lg:grid-cols-12` (wide cards span 7, narrow 5); blog cards `sm:grid-cols-2 lg:grid-cols-3`; skills `sm:grid-cols-2 xl:grid-cols-4`.

### Breakpoints

| Width     | What changes                                                                                                           |
| --------- | ---------------------------------------------------------------------------------------------------------------------- |
| < 420 px  | Hero/contact CTAs stack full-width (`min-[420px]:flex-row`)                                                            |
| `sm` 640  | More padding, header shows name + role, rounded-full header                                                            |
| `md` 768  | Project grid goes 2-up                                                                                                 |
| `lg` 1024 | Desktop nav and "Start a project" appear; theme/language toggles move from the header to floating buttons bottom-right |
| `xl` 1280 | Skills grid goes 4-up                                                                                                  |

## Shape and depth

- Radii: pills and buttons `rounded-full`; cards `rounded-[1.5rem]`; project cards `rounded-[1.75rem]`; inverted panels and the portrait `rounded-[2rem]`; small tiles `rounded-xl`/`rounded-2xl`.
- Borders: `border border-line`; hover `hover:border-cool-indigo/40` (or `accent/40` for icon buttons).
- Shadows are soft and offset downward, e.g. `shadow-[0_20px_50px_-32px_rgb(0_0_0_/_40%)]`. Use them on hover or on floating elements, not at rest on every card.
- Hover lift: `hover:-translate-y-0.5` (buttons) or `hover:-translate-y-1` (cards), `transition duration-300`.

## Components and patterns

| Pattern            | Classes / file                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Primary button     | `bg-accent-button hover:bg-accent-button-hover text-white rounded-full min-h-13 px-7 py-3.5 text-sm font-bold`                      |
| Secondary button   | `border border-line bg-surface/60 text-ink hover:border-cool-indigo/40 hover:text-cool-indigo rounded-full`                         |
| Icon button        | `grid h-11 w-11 place-items-center rounded-full border border-line` (`h-10 w-10` in the mobile header)                              |
| Card               | `.cool-card` (surface background) + `border-line rounded-[1.5rem]`                                                                  |
| Icon tile          | `.cool-icon` (indigo-tinted square, `rounded-xl`/`rounded-2xl`)                                                                     |
| Divider rule / dot | `.cool-rule`, `.cool-dot`                                                                                                           |
| Inverted panel     | `bg-ink text-canvas rounded-[2rem]` with `panel-*` text tokens                                                                      |
| Tags               | `components/blog/PostTags.tsx` — `card` (static pills), `header` (accent-soft links), `footer` (`#tag` links)                       |
| Blog search        | `components/blog/BlogExplorer.tsx` — full-width search pill, icon-only clear button (`h-11`), live result count, existing card grid |
| Feed links         | Blog index pills using the secondary-button treatment; RSS/Atom/JSON Feed names stay compact and locale-independent                 |
| Post cover         | `components/blog/PostCover.tsx` — see `BLOG.md`                                                                                     |
| Icons              | `lucide-react`, sizes 14–22, always `aria-hidden="true"` when decorative; GitHub/LinkedIn come from `components/ui/Icons.tsx`       |

## Motion

- CSS only: `.hero-enter` (+ `.hero-enter-delay`), `.mobile-menu-enter`, `.not-found-enter`, Tailwind transitions. There is no animation library; do not add one for small effects.
- Keep durations 200–700 ms with ease-out curves.
- `prefers-reduced-motion: reduce` collapses all animations and transitions globally (`globals.css`). Do not bypass it.

## Accessibility

- Touch targets at least 44 px (`h-11`, `min-h-11`, `min-h-13` for primary CTAs).
- Focus ring: global `:focus-visible` outline in `cool-indigo` with 4 px offset. Do not remove outlines.
- Decorative SVGs and icons get `aria-hidden="true"`; icon-only buttons get `aria-label` and `title` from translations.
- Text over images uses a dark scrim (`bg-black/55`) or sits on solid colour.
- Use semantic elements: `dl/dt/dd` for meta pairs, `time dateTime`, `nav aria-label`, `aria-current="location"` for the active section.
- All user-visible strings come from `messages/{en,tr}.json`; never hard-code English in components.

## Theme mechanics

- The `dark` class on `<html>` drives the theme. `components/layout/ThemeScript.tsx` sets it before first paint from `localStorage.theme` or the system preference; `context/ThemeContext.tsx` toggles it.
- Server snapshot defaults to dark.
- New colours must be added as a token pair in both `:root` and `.dark`, then exposed in `@theme inline`.

## Checklist before shipping a visual change

1. No horizontal scroll at 320, 360, 375, 390, 412, 430 and 768 px (`document.documentElement.scrollWidth === clientWidth`).
2. Nothing fixed overlaps content on phones.
3. Light and dark both readable; no raw greys or blues introduced.
4. English and Turkish both fit.
5. `pnpm lint:check`, `pnpm exec tsc --noEmit`, `pnpm build` pass.
