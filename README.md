# Usman Zaheer – portfolio

One-page portfolio for Usman Zaheer, Magento 2 Developer: hero, about, skills,
experience and a contact form.

Built with TanStack Start (React 19), TypeScript, Tailwind CSS 4 and Netlify
Forms. Fonts are self-hosted through Fontsource.

## Run locally

Needs Node 22.13+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

The contact form only delivers messages on a Netlify deploy. Locally it shows
its error message.

## Common edits

- **Text, skills, experience:** `src/content.ts`
- **CV:** put one PDF in `src/assets/cv/`. The "Download CV" button appears on
  the next deploy.
- **Skill card sizes and visuals:** `src/components/skills-bento.tsx`. A new
  skill needs a visual there too.
- **Colors and fonts:** variables at the top of `src/styles.css`, with dark and
  light values
- **Domain change:** update `siteUrl` in `src/content.ts`, plus
  `public/robots.txt` and `public/sitemap.xml`
