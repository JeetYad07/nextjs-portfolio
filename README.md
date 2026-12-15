# Jeet Bahadur: Portfolio (Next.js + TypeScript)

My personal portfolio, built to show how I approach a production Next.js site: server components, a deliberate rendering strategy for each route, technical SEO, accessibility and tests.

**Live:** https://your-name.vercel.app <!-- TODO: replace after deploying -->

| Dark | Light |
| --- | --- |
| ![Home page, dark theme](docs/home-dark.png) | ![Home page, light theme](docs/home.png) |

## Lighthouse

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 99 | 100 | 100 | 100 |
| `/projects` | 99 | 100 | 100 | 100 |
| `/projects/[slug]` | 97 | 100 | 100 | 100 |

<!-- TODO: after deploying, run Lighthouse on the live URL (Chrome DevTools → Lighthouse) and add a screenshot at docs/lighthouse.png -->

## Tech stack

- **Next.js 16** (App Router, React Server Components, Cache Components)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** with a small token-based theme (light and dark), and **Archivo** loaded once through `next/font` with its width axis
- **GitHub REST API** as the data source for projects
- **Jest + React Testing Library** for unit and component tests
- **GitHub Actions** CI: lint → type-check → test → build
- Deployed on **Vercel**

## Design

The site is built around what I actually do at work: data-heavy interfaces. So the hero isn't a stats banner, it's a working table of things I've built:

- **Sortable columns** with `aria-sort`, keyboard-operable header buttons and a live region that announces the new order
- **Column pinning**: on a phone the table scrolls sideways and the project column stays put (`position: sticky`)
- **Animated re-sorting** with the View Transitions API, skipped when the visitor prefers reduced motion. It's the only motion on the page, and it only runs when someone clicks.

Everything else stays quiet so the table carries the page:

| Token | Value | Used for |
| --- | --- | --- |
| Paper | `#F5F6F3` | background |
| Ink | `#16181C` | text |
| Rule | `#D8DBD3` | table grid lines, and nowhere else |
| Graphite | `#5C6169` | secondary text |
| Highlighter | `#F2E27A` | the sorted column and hovered row |
| Ultramarine | `#2A35D6` | links, sort indicator, focus ring |

**Type** is one variable family, Archivo, at three widths: wide and heavy (`wdth 125`) for the name, normal for reading, and semi-condensed with tabular figures (`wdth 88`) for table data so numbers line up. Dark mode follows the OS, and the toggle is saved per visitor and applied before first paint, so there's no flash and no hydration mismatch.

## Rendering strategy (and why)

Each route uses the cheapest rendering mode that still gives correct, fresh content:

| Route | Mode | Why |
| --- | --- | --- |
| `/` | **Static + ISR** (revalidate 1h) | Content barely changes. Prerendered HTML gives the best TTFB and LCP. Featured projects come from the cached GitHub call, so they refresh hourly without a redeploy. |
| `/projects` | **Partial prerender**: static shell + **SSR** search results | The heading, form and skeleton are static and served instantly. `?q=` is request-time data, so only the results stream in from the server. Search is a plain GET `<form>`, so it works with JavaScript disabled. |
| `/projects/[slug]` | **SSG** via `generateStaticParams` + on-demand for new repos | Every known repo is prerendered at build time. A repo created later is rendered on its first visit and then cached, like ISR's `fallback: 'blocking'`. |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | **Static** | Generated from the same data at build time. |
| `/api/revalidate` | **Dynamic** route handler | On-demand revalidation, protected by a secret. |

### How caching works

`getProjects()` in [`src/lib/github.ts`](src/lib/github.ts) is the only place that fetches data:

```ts
export async function getProjects() {
  "use cache";
  cacheLife("hours");        // ≈ ISR revalidate: 3600
  cacheTag("github-repos");  // lets /api/revalidate refresh it on demand
  ...
}
```

- With **Cache Components** (Next 16), `'use cache'` + `cacheLife` replaces `export const revalidate` and `getStaticProps({ revalidate })`. The result is baked into the static HTML and refreshed with stale-while-revalidate: visitors never wait for GitHub.
- **On-demand revalidation:** `POST /api/revalidate` with `Authorization: Bearer $REVALIDATE_SECRET` calls `revalidateTag("github-repos", "max")`. A GitHub webhook on push can call it, so the site updates within seconds of new code.
- **Resilience:** if GitHub is down or rate-limited (60 req/h without a token), it falls back to a bundled list, so the build never fails.

## SEO checklist

- [x] Per-page `title`, `description` and canonical URL through the Metadata API (`metadata` / `generateMetadata`), with a title template (`%s | Jeet Bahadur`)
- [x] Open Graph and Twitter cards, plus a **generated OG image** (`app/opengraph-image.tsx`)
- [x] `sitemap.xml` built from the project data, and `robots.txt`
- [x] **JSON-LD** structured data: `Person` on the home page, `SoftwareSourceCode` on each project, escaped against `</script>` injection
- [x] Metadata in the initial `<head>`, not streamed (`/projects` uses static metadata on purpose, see the comment in the file)
- [x] Semantic HTML, one `<h1>` per page, ordered headings, a skip link and visible focus styles
- [x] `next/font` for self-hosted fonts with no layout shift

**A trade-off I know about:** with Cache Components and streaming, an unknown `/projects/<slug>` renders the not-found UI with `<meta name="robots" content="noindex">` but HTTP **200**, because the shell has already streamed before `notFound()` runs. Search engines respect the `noindex`. If a strict 404 status were required, I'd check the slug in `proxy.ts` (formerly middleware) before rendering.

## Project structure

```
src/
  app/
    layout.tsx              # root layout + site-wide metadata
    page.tsx                # home (static + ISR)
    projects/page.tsx       # list + SSR search
    projects/[slug]/page.tsx# detail (SSG + generateMetadata + JSON-LD)
    sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx
    api/revalidate/route.ts # on-demand revalidation
  components/               # BuiltTable (sortable, client), RepoTable, SiteHeader/Footer, ThemeToggle
  lib/
    site.ts                 # ← all personal content lives here
    github.ts               # cached data fetching ('use cache')
    projects.ts             # pure helpers (normalise, sort, search), unit tested
    json-ld.tsx             # schema.org builders + safe serialiser
    sort.ts                 # generic, stable, null-safe table sorting
__tests__/                  # Jest + React Testing Library
```

## Getting started

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / server |
| `npm test` | Jest unit and component tests |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types + `tsc --noEmit` |

### Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Canonical URLs, OG tags, sitemap |
| `GITHUB_TOKEN` | No | Raises the GitHub API rate limit |
| `REVALIDATE_SECRET` | No | Enables `POST /api/revalidate` |

## Deploy

1. Push to GitHub, then import the repo at [vercel.com/new](https://vercel.com/new).
2. Set `NEXT_PUBLIC_SITE_URL` to the Vercel URL (or your domain) and redeploy.
3. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Testing

```bash
npm test
```

- `projects.test.ts`: slugging, normalising the GitHub API shape, filtering forks and archived repos, sorting, search and featured selection
- `json-ld.test.ts`: schema.org output and XSS-safe serialisation
- `sort.test.ts`: locale-aware text sorting, numeric sorting, nulls always last, direction toggling
- `BuiltTable.test.tsx`: clicking and keyboard-sorting columns, `aria-sort` state, the screen-reader announcement, all with `user-event` and queried by role, the way a user or screen reader finds them
- `RepoTable.test.tsx`: links to detail pages, machine-readable dates, missing-language fallback

Async server components are best covered end to end (Playwright). That's the next step.
