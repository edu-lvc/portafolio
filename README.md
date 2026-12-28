# Eduardo Jurado — Portfolio

Personal portfolio for **Eduardo Felipe Jurado Ramos**, a Software Engineer in David, Chiriquí, Panama working on enterprise software with .NET, C#, Rust and SQL Server, application security and AI agent-assisted development.

The site is a prerendered, bilingual (English default, Spanish) Next.js application. Every professional claim is traceable to a public source: upstream pull requests, public repositories, or the profile's own verified data. There are no invented metrics, skill percentages or simulated activity.

**Live site:** <https://eduardo-felipe-jurado.amplify.app>

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.4 (App Router, static generation) |
| UI | React 19.3, TypeScript 5.9 |
| Styling | Tailwind CSS 4.3 (CSS-first theme in `app/globals.css`) |
| Icons | Lucide |
| Type | Geist, Geist Mono via `next/font` |
| Deployment | AWS Amplify (or any Node host) |

No database, CMS or backend service is required.

---

## Requirements

- Node.js 20.9 or newer (24 recommended: it is the AWS Amplify runtime)
- npm 10 or newer

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The root route redirects to `/en`; Spanish lives at `/es`.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (static generation) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`eslint .`) |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (Node test runner, Node 22.18+) |

## Environment

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | In production | Public origin used for canonical URLs, hreflang, Open Graph URLs and the sitemap. No trailing slash. When unset, `AMPLIFY_APP_URL` is used if AWS Amplify provides it, or `http://localhost:3000`. |

Set `NEXT_PUBLIC_SITE_URL` **before** the production build so metadata and the sitemap are generated with the final domain.

---

## Project structure

```
app/
  [locale]/
    layout.tsx           Root layout: fonts, <html lang>, viewport
    page.tsx             Static page per locale (dynamicParams = false)
    opengraph-image.tsx  Per-locale 1200×630 social image
    not-found.tsx        Localized 404
  globals.css            Tailwind v4 theme, base styles, utilities
  icon.svg               Favicon (EJ monogram)
  robots.ts              robots.txt
  sitemap.ts             sitemap.xml with hreflang alternates
components/
  site/                  Page sections and navigation
  ui/                    Section, rows, badges
content/
  types.ts               Content contracts
  en.ts / es.ts          All UI copy, both languages
  contributions.ts       PR descriptions and saved fallback list
  images/                Software screenshots (Elsa and Claupet: official repos, MIT)
lib/
  site.ts                Identity, links, date of the saved PR list
  github.ts              Live PR list from GitHub, refreshed hourly
  pull-requests.ts       Filtering and counting (tested)
  i18n.ts                Locales and dictionary lookup
  metadata.ts            Canonical, hreflang, OG/Twitter metadata
```

## Editing content

- **Copy:** `content/en.ts` and `content/es.ts`. Both are typed by `SiteContent` in `content/types.ts`, so a missing field fails `npm run typecheck`.
- **Identity, email and links:** `lib/site.ts`.
- **Contributions:** automatic. The list, status and counters come from GitHub's public API (`lib/github.ts`), refreshed at most once an hour when someone visits. No token is used, so private repositories cannot appear. Own repositories, drafts and pull requests closed without merging are left out.
- **Contribution descriptions:** `content/contributions.ts`. A pull request that is not in this file shows its GitHub title. Write in the present tense, so the text stays right after a merge.

If GitHub fails, the published page keeps its last good data. If it fails during a build, the list in `content/contributions.ts` is used with the date in `site.verifiedOn`; update both together.

### Data policy

- No invented numbers, followers, stars, clients, salaries or dates.
- Dates and metrics come from the owner's CV and LinkedIn profile.
- The Panama Fuel Prices API is marked *in development* with no repository link, because none is public.

---

## SEO and accessibility

- Static `/en` and `/es` routes with correct `<html lang>`.
- Canonical URL per locale and `hreflang` alternates including `x-default`.
- Open Graph and Twitter cards, with a generated 1200×630 image per locale.
- `sitemap.xml`, `robots.txt`, semantic landmarks and a single `h1` per page.
- JSON-LD `Person` schema: name, role, location, education, GitHub/LinkedIn profiles.
- Skip link, visible focus rings. No client-side components of its own.
- Reduced-motion support; hover-only effects are decorative.
- Verified with axe-core 4.10.2 (WCAG 2.0/2.1 A + AA): 0 violations on `/en` and `/es`, desktop and mobile.

---

## Deploy to AWS Amplify

The project uses Next.js server features (redirects and response headers), so it is deployed as a Next.js app and **not** as a static export.

`amplify.jsonc` holds the configuration, with the official Next.js adapter. Every push to `main` deploys to production; other branches deploy to a preview environment.

---

## Rights

Personal project. The text and project descriptions belong to Eduardo Felipe Jurado Ramos and are not licensed for reuse. Third-party trademarks and project names belong to their respective owners.
