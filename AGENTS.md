# AGENTS.md

One-page portfolio for Usman Zaheer, Magento 2 Developer. TanStack Start, React
19, Tailwind CSS 4, TypeScript (strict), deployed on Netlify.

## Structure

- `src/content.ts` – all profile content, `siteUrl`, and `cvUrl`
- `src/routes/__root.tsx` – HTML shell, SEO and social meta, font preloads
- `src/routes/index.tsx` – the page, JSON-LD, canonical URL, CDN cache headers
- `src/components/site-header.tsx` – floating glass nav with active-section highlight
- `src/components/theme-toggle.tsx`, `src/lib/theme.ts` – light/dark switch
- `src/components/skills-bento.tsx` – skill cards, their sizes and CSS/SVG visuals
- `src/components/experience-timeline.tsx` – timeline of roles, oldest first
- `src/components/hero-backdrop.tsx` – drifting hero glows and code symbols
- `src/components/typed-roles.tsx` – typing effect for `profile.roles`
- `src/components/theme-blueprint.tsx` – hero wireframe of a Magento page
- `src/components/contact-form.tsx` – Netlify Forms submission and its states
- `src/components/ui/` – shadcn/ui primitives in use; add with `npx shadcn add`
- `public/__forms.html` – static copy of the form that Netlify registers
- `src/routeTree.gen.ts` – generated, don't edit

## Decisions

- **Only facts the owner supplied.** Don't add projects, clients, degrees,
  statistics or testimonials unless the owner provides them.
- **CV button is file-driven.** `cvUrl` globs `src/assets/cv/*.pdf` at build
  time; with no PDF, the button isn't rendered. Keep a single PDF there.
- **Forms.** The page is server-rendered, so the form posts to `/__forms.html`,
  never `/`. Field names must match in `contact-form.tsx` and `__forms.html`.
- **Dark by default, light on request.** `data-theme` on `<html>` picks the
  colors in `src/styles.css`. An inline head script applies a saved choice
  before first paint, so the cached HTML stays the same for everyone. If
  `--background` changes, update `themeColors` in `src/lib/theme.ts`.
- **One accent.** Orange is `--primary` for text and lines. The gradient is
  `bg-brand` (with `text-brand-foreground`) for fills and `text-brand` for large
  text only.
- **Hover movement uses `translate`,** because `.reveal` animates `transform`
  and would override it.
- **No stock photos.** Visuals are drawn in CSS or SVG.
- **Motion is CSS, plus one timer.** Only the typing effect uses JavaScript; no
  animation libraries. The hero loops forever, so it keeps a pause button, and
  reduced motion turns everything off. `.reveal` uses scroll-driven animations inside
  `@supports`; unsupported browsers and reduced-motion users see static content.
- **Template hints.** The hero toggle sets `data-hints`, which outlines every
  `[data-template]` section, like Magento's template path hints. The paths are
  labels, not real files.
- **CDN caching.** The page is cached for a year because deploys clear the cache.
  Revisit this if it ever renders per-request data.
- `public/og.png` is a static image. Redo it if the name or title changes.

## Conventions

Import with the `@/` alias, use theme classes rather than raw colors, and format
with `pnpm format`.
