# AGENTS.md

Personal portfolio for a 13-year-old developer/creator. All UI copy is in **Uzbek (Latin script)**. Dark, gradient-heavy visual style.

## Stack

TanStack Start + React 19, TanStack Router (file-based), Tailwind CSS 4, Content Collections (markdown), Netlify Forms. Deployed on Netlify (`vite build` → `dist/client`).

## Key files

- `src/lib/profile.ts` — single source of truth for name, initials, bio, roles, stats, skills, interests, plus `formatDate()` (Uzbek month names; avoids locale differences between SSR and client).
- `src/routes/__root.tsx` — HTML shell (`lang="uz"`, `class="dark"`), `SiteHeader`, `SiteFooter`, SEO meta.
- `src/routes/index.tsx` — home page (hero with typewriter, about, skills, featured projects, blog preview, CTA).
- `src/routes/projects.tsx` — projects with client-side tag filter.
- `src/routes/yol.tsx` — "Yo'lim" learning timeline from the `education` collection.
- `src/routes/blog/index.tsx`, `src/routes/blog/$slug.tsx` — blog.
- `src/routes/contact.tsx` + `public/contact.html` — Netlify Forms contact form. The static HTML file lets Netlify detect the form at deploy; the React form POSTs to `/contact.html`. Keep fields in both files in sync.
- `src/components/PageHero.tsx` — shared page header with gradient blobs.
- `content-collections.ts` — schemas for `education`, `blog`, `projects` (projects support `emoji`, `featured`, `status`).
- `src/styles.css` — theme tokens and custom utilities: `.text-gradient`, `.bg-gradient-brand`, `.glass`, `.glow-card`, `.grid-bg`, `.blob`, `.prose-dark`, `.animate-rise`. Fonts: Unbounded (`font-display`) + Manrope.

## Conventions

- Tailwind utilities + the custom classes above; `cn()` from `src/lib/utils.ts`.
- `@/` alias → `src/`.
- Owner is a minor: do not add addresses, phone numbers, school names, or location data to the site.
