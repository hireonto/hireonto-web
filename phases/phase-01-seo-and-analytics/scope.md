# Phase 01 - SEO and analytics

**Goal:** Prospects searching for AI hiring tools can find every public HireOnto page on Google under https://hireonto.com. The owner can see in GA4 and Ahrefs which pages people land on and which of those visits end in a verified demo request. Today the owner sees none of this.

**Done when:** On a production build (`next start`), `/sitemap.xml` lists every page route and every page linked from the header or footer, all on `https://hireonto.com` with a valid `lastmod`. All 18+ of those URLs return 200 with one `https://hireonto.com` canonical, no `noindex`, a unique title, a meta description, and an `og:image` and `twitter:image` that load. `robots.txt` points to `https://hireonto.com/sitemap.xml` and blocks `/api/`. Every page loads gtag.js for `NEXT_PUBLIC_GA_ID` and the Ahrefs script with key `i1oS7WjoPpnYZggRMSfCtg`. A verified demo request sends a GA4 `generate_lead` event. A build with `VERCEL_ENV=preview` is `noindex` everywhere, has `Disallow: /` in robots.txt, and loads no analytics. The gate runs below prove all of this. After deploy, `curl -s -m 10 https://hireonto.com/` shows the real GA ID and canonical `https://hireonto.com`, `curl -sI -m 10 https://www.hireonto.com/` shows a 301/308 to `https://hireonto.com/`, and GA4 Realtime shows a page_view, plus a `generate_lead` after a test demo request. The code side closes at the gate. The owner signs off the phase after running these post-deploy checks.

## Found on today's code (build of commit 63d7009, 2026-12-04)

- Without `NEXT_PUBLIC_SITE_URL`, canonical links, `og:url`, `sitemap.xml` and `robots.txt` all say `http://localhost:3002`. On Vercel the fallback is `VERCEL_PROJECT_PRODUCTION_URL`, so the result depends on which domain Vercel picks.
- Inner pages have no `og:image` or `twitter:image`: `pageMeta()` in `lib/seo.ts` replaces the root `openGraph` block, and there is no `twitter-image` file.
- `pageMeta()` hard-codes `robots: index, follow`, so preview deployments (`*.vercel.app`) can be indexed as duplicates of the live site.
- `robots.txt` does not block `/api/`.
- Organization JSON-LD has no `logo` and there is no `WebSite` JSON-LD. `SoftwareApplication` declares `price: 0`, which tells Google the product is free.
- No Google Analytics and no Ahrefs script.
- `/cookies` says "If we enable analytics, we will update this page".

## In scope

| Item | Notes |
|---|---|
| `lib/indexing.ts` (new) | No imports, so Node can load it in tests. Exports `canonicalOrigin(env)`: `NEXT_PUBLIC_SITE_URL` without a trailing slash if non-empty, else `https://hireonto.com`. Also exports `isProductionSite(env)`: false if `NEXT_PUBLIC_NOINDEX === '1'`, false if `VERCEL_ENV` is non-empty and not `production`, otherwise true. |
| `lib/site.ts` | `site.url = canonicalOrigin({ NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL })`. The variable is named explicitly so Next inlines it in client bundles too (header.tsx imports site). Drop the `VERCEL_PROJECT_PRODUCTION_URL` and localhost fallbacks. |
| `lib/seo.ts` `pageMeta()` | `robots` comes from `isProductionSite`: index/follow in production, `noindex, nofollow` otherwise. `openGraph.images` and `twitter.images` point to the root `/opengraph-image`, so every page has a share image. |
| `app/layout.tsx` | Same env-driven `robots` at root. Adds `verification.google` from `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` when set (Search Console). Renders `<Analytics />`. |
| `app/robots.ts` | Production: `Allow: /`, `Disallow: /api/`, sitemap at `${site.url}/sitemap.xml`. Not production: `Disallow: /`. |
| `app/sitemap.ts` (`/sitemap.xml`) | Owner asked for the sitemap to be part of this phase (2026-12-04). Every URL uses `site.url` (`https://hireonto.com`), not localhost. The sitemap lists every page route and every page the header and footer link to, so the product and solution pages are included. Each entry has a `lastModified` that is a real date and not in the future. Today the date is hard-coded `2026-11-14`; change it to one `site.updatedAt` constant in `lib/site.ts`, set to the build date of this phase. Locked test: "sitemap.xml covers every page route…". |
| `components/analytics.tsx` (new) | Server component with `next/script`, rendered only when `isProductionSite`. GA4 gtag.js plus config for `NEXT_PUBLIC_GA_ID`, only when that variable is set. Ahrefs `https://analytics.ahrefs.com/analytics.js` with `data-key="i1oS7WjoPpnYZggRMSfCtg"`, async. |
| `components/demo-form.tsx` | After `/api/demo/submit` succeeds (before `setStep('done')`), call `window.gtag?.('event', 'generate_lead', { form: 'demo' })`. No-op when GA is off. No form data and no email in the event. |
| `package.json` | `"engines": { "node": ">=22.18" }`. The locked unit test needs Node's built-in TypeScript stripping. |
| `components/json-ld.tsx` | Organization gets `logo` as an absolute URL (`/brand/logo.svg` or the app icon). Adds `WebSite` JSON-LD with `name` and `url`. Removes the `price: 0` offer from `SoftwareApplication`. |
| `app/cookies/page.tsx`, `app/privacy/page.tsx` | Name Google Analytics (cookies, opt-out link) and Ahrefs Web Analytics (cookieless). Update the "Last updated" date. |
| `.env.example`, `README.md` | Add blank `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_NOINDEX`. Make `RESEND_API_KEY` blank again (rule 2: the working copy currently holds a real key). Update the README SEO section with the env vars, the preview rule, the owner steps below, and a note that GA4 runs without a consent banner (EU/UK exposure, revisit if EU traffic grows). |

## Out of scope

- Owner steps after deploy, not code (listed in the README by task 5):
  1. In Vercel → Settings → Environment Variables (Production), set `NEXT_PUBLIC_GA_ID` to the real G- ID, and optionally `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Then redeploy, because `NEXT_PUBLIC_*` values are fixed at build time.
  2. In Vercel → Domains, redirect `www.hireonto.com` to `hireonto.com`.
  3. Submit `https://hireonto.com/sitemap.xml` in Google Search Console and verify the site in Ahrefs.
  4. Run the post-deploy check from "Done when".
- Rotating the Resend key: `git log --all -p -- .env.example` shows it was never committed or pushed (checked 2026-12-04). It has only been read locally, so rotating is optional and up to the owner.
- Cookie consent banner: the owner chose to load analytics for everyone and disclose it in the policies (2026-12-04). A banner can be a later phase if EU traffic needs it.
- Per-page custom OG images, new content, keyword rewrites, blog: later phases.
- The Next.js upgrade that `next build` recommends: a separate quick change.

**Removes tests:** none

**Locked tests:**
- tests/seo.test.mjs
- tests/indexing.test.mjs
- tests/preview.test.mjs

**Gate runs:**
- `env -u VERCEL_ENV -u NEXT_PUBLIC_NOINDEX NEXT_PUBLIC_SITE_URL=https://hireonto.com NEXT_PUBLIC_GA_ID=G-TEST123 npx next build && node --test --test-timeout=300000 tests/indexing.test.mjs tests/seo.test.mjs && env -u NEXT_PUBLIC_NOINDEX VERCEL_ENV=preview NEXT_PUBLIC_SITE_URL=https://hireonto.com NEXT_PUBLIC_GA_ID=G-TEST123 npx next build && node --test --test-timeout=300000 tests/preview.test.mjs`

This is one command on purpose. Both builds write `.next`, so the production tests must run before the preview build replaces it. Node 22.18 or newer is needed. The project checks in `.phaseproof/config.json` (typegen + tsc, eslint) run at every check and gate as well.

**Budget:** 380 lines, 15 files

## Decisions

- Canonical origin is `https://hireonto.com` (apex), owner, 2026-12-04.
- The GA4 ID comes from `NEXT_PUBLIC_GA_ID` (set in Vercel), owner, 2026-12-04. With no ID, GA is off; Ahrefs still loads.
- Analytics loads for every visitor with no consent banner, and the cookie and privacy pages disclose it, owner, 2026-12-04.
- Use plain `next/script` (default `afterInteractive`) for both scripts instead of adding `@next/third-parties`, so there is no new dependency. Ahrefs is a fixed public site key, so it stays in code.
- Preview builds are noindex with no analytics. This keeps `*.vercel.app` out of Google and out of the analytics data. ADR 0001 still holds; no new ADR.
