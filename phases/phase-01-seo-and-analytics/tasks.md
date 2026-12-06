# Phase 01 tasks

Read `node_modules/next/dist/docs/01-app/02-guides/scripts.md`, `third-party-libraries.md` (Google Analytics section) and the metadata/sitemap docs under `01-app/03-api-reference` before writing code (rule 1). Needs Node 22.18 or newer.

Manual checks below use a server started in the background: `npx next start -p 3998 > /dev/null 2>&1 &`, then stop it with `pkill -f "next start -p 3998"`.

## 1 · Canonical origin and environment

- [ ] Create `lib/indexing.ts` with `canonicalOrigin(env)` and `isProductionSite(env)` exactly as scope.md describes. It has no imports, and `env` is typed `Record<string, string | undefined>`.
- [ ] `lib/site.ts`: `url: canonicalOrigin({ NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL })`. Remove the `VERCEL_PROJECT_PRODUCTION_URL` and localhost fallbacks. Add `updatedAt` (ISO date, the day this phase is built).
- [ ] `package.json`: add `"engines": { "node": ">=22.18" }`.

**Check:** `node --test tests/indexing.test.mjs` reports `pass 5` and `fail 0`.

## 2 · Sitemap

- [ ] `app/sitemap.ts`: use `site.updatedAt` for `lastModified` instead of the hard-coded `'2026-11-14'`. Make sure every page route is listed (the 12 core pages plus every product and solution).
- [ ] If a page route exists that should not be indexed, leave it out of the sitemap and give it `noindex`. Today there is none.

**Check:** build as in task 7, start on 3998, then `curl -s -m 10 localhost:3998/sitemap.xml | grep -o '<loc>https://hireonto.com' | wc -l` prints 22 (12 core + 6 products + 4 solutions) and `curl -s -m 10 localhost:3998/sitemap.xml | grep -c localhost` prints 0.

## 3 · Page metadata, robots and share images

- [ ] `lib/seo.ts` `pageMeta()`: `robots` is `{ index: true, follow: true }` when `isProductionSite(process.env)`, else `{ index: false, follow: false }`. Add `images` to `openGraph` (`/opengraph-image`, 1200×630, alt) and to `twitter`, so every page carries a share image.
- [ ] `app/layout.tsx`: root `robots` uses the same rule. Add `verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }` only when set.
- [ ] `app/robots.ts`: in production, `allow: '/'`, `disallow: '/api/'`, and the sitemap URL. Otherwise `disallow: '/'`.
- [ ] Check that the home page's `title.absolute` override still renders, and that no two sitemap pages share a `<title>`.

**Check:** with the server on 3998, `curl -s -m 10 localhost:3998/pricing | grep -o '<meta property="og:image"[^>]*>'` prints a `https://hireonto.com/opengraph-image...` tag, and `curl -s -m 10 localhost:3998/robots.txt` shows `Disallow: /api/` and `Sitemap: https://hireonto.com/sitemap.xml`.

## 4 · Structured data

- [ ] `components/json-ld.tsx`: Organization gets `logo: \`${site.url}/brand/logo.svg\`` (or the PNG app icon if Google rejects SVG in the Rich Results Test). Add `WebSiteJsonLd` (`name`, `url`) and render it in `app/layout.tsx`. Remove the `offers` block with `price: '0'` from `SoftwareJsonLd`.

**Check:** `curl -s -m 10 localhost:3998/ | grep -o '"@type":"[A-Za-z]*"' | sort -u` lists `Organization`, `WebSite` and `SoftwareApplication`, and `curl -s -m 10 localhost:3998/ | grep -c '"price":"0"'` prints 0.

## 5 · Google Analytics, Ahrefs and the lead event

- [ ] `components/analytics.tsx`: a server component that returns `null` unless `isProductionSite(process.env)`. When `process.env.NEXT_PUBLIC_GA_ID` is set, render `<Script src="https://www.googletagmanager.com/gtag/js?id=${id}" />` and an inline `<Script id="ga-init">` that defines `dataLayer`/`gtag` and calls `gtag('config', id)`. Always render `<Script src="https://analytics.ahrefs.com/analytics.js" data-key="i1oS7WjoPpnYZggRMSfCtg" async />`.
- [ ] Render `<Analytics />` in the root layout `<body>`, after `<Footer />`.
- [ ] `components/demo-form.tsx`: after `/api/demo/submit` returns OK, call `window.gtag?.('event', 'generate_lead', { form: 'demo' })` before `setStep('done')`. Declare `gtag` on `Window` with a type, not `any`. Send no email or form fields.

**Check:** for each of `/ /pricing /demo /product/ai-interviews`, `curl -s -m 10 localhost:3998$p | grep -o 'gtag/js?id=G-TEST123\|analytics.ahrefs.com/analytics.js' | sort -u | wc -l` prints 2. In a browser on the production build, the Network tab shows the `gtag/js` and `analytics.js` requests and a `collect` hit, and a verified demo submit sends a `collect` hit with `en=generate_lead`.

## 6 · Policies, env and docs

- [ ] `app/cookies/page.tsx`: replace the "If we enable analytics" text with a section on Google Analytics 4 (`_ga` cookies, purpose, Google opt-out link https://tools.google.com/dlpage/gaoptout) and Ahrefs Web Analytics (cookieless, aggregate). Update "Last updated".
- [ ] `app/privacy/page.tsx`: add an analytics paragraph naming Google Analytics and Ahrefs, linking to `/cookies`. Update "Last updated".
- [ ] `.env.example`: add blank `NEXT_PUBLIC_SITE_URL=`, `NEXT_PUBLIC_GA_ID=`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=` and `NEXT_PUBLIC_NOINDEX=`, each with a one-line comment. Set `RESEND_API_KEY=` back to blank.
- [ ] `README.md` SEO section:
  - list the new env vars
  - explain the preview noindex rule
  - note that there is no consent banner (EU/UK exposure)
  - note that `site.updatedAt` in `lib/site.ts` must be bumped whenever page content changes, so sitemap `lastmod` stays truthful
  - list the owner steps in order:
    1. Set `NEXT_PUBLIC_GA_ID` in Vercel Production and redeploy.
    2. Redirect www to the apex domain in Vercel.
    3. Submit the sitemap in Search Console.
    4. Verify the site in Ahrefs.
    5. Run the post-deploy check from scope.md "Done when", including `curl -sI -m 10 https://www.hireonto.com/`, which should show a 301/308 to `https://hireonto.com/`.

**Check:** `grep -E '^RESEND_API_KEY=\s*(#.*)?$' .env.example` prints one line and `grep -cE 're_[A-Za-z0-9]{10,}' .env.example` prints 0.

## 7 · Gate

- [ ] Stop any `next start` on ports 3996–3998, then run the gate command from scope.md "Gate runs". All production and preview tests pass, including the 404 guard.
- [ ] Run the project checks: `npx next typegen && npx tsc --noEmit --incremental false` and `npx eslint app components lib`.

**Check:** the gate command exits 0, with `fail 0` in both `node --test` summaries, and both project checks exit 0.

## Traps in this phase

- `NEXT_PUBLIC_*` values are inlined at build time, and most pages are prerendered. Robots, canonical and analytics are fixed when the build runs. Vercel sets `VERCEL_ENV` at build, so previews get noindex. A local build must be redone after changing env. That is also why the gate builds twice.
- `.env.local` is loaded by `next build` and `next start`, but process env wins. That's why the gate command sets `NEXT_PUBLIC_SITE_URL` and sets or unsets `VERCEL_ENV`/`NEXT_PUBLIC_NOINDEX` explicitly. `env -u` does not stop `next build` from loading them out of `.env*` files, so no `.env*` file may set `VERCEL_ENV` or `NEXT_PUBLIC_NOINDEX`. `vercel env pull` writes `VERCEL_ENV="development"` into `.env.local`; remove that line before running the gate.
- If you set `openGraph` in `pageMeta()`, it replaces the root `openGraph`, so the image must be given explicitly there. Don't rely on inheritance from `app/opengraph-image.tsx`.
- `lib/indexing.ts` must stay import-free. The locked unit test loads it with Node's type stripping, which can't resolve the `@/` alias.
- Read `process.env.NEXT_PUBLIC_SITE_URL` by its full name in `lib/site.ts`. Passing all of `process.env` stops Next from inlining it in client bundles.
- The first `next build` on this machine printed a Next.js security-advisory notice and exited 1, and the retry built fine. If the gate's build fails this way, rerun it. The upgrade is out of scope.
- The locked test for `generate_lead` only proves the event is shipped in the /demo bundle. Fire it only after `/api/demo/submit` succeeds; the browser check in task 5 is the real proof.
- `tests/seo.test.mjs` reads `.next/app-path-routes-manifest.json`, an internal Next 16.4.3 file. A later Next upgrade may rename it, and the test would then fail with ENOENT.
- The locked tests fail fast if their port (3997 production, 3996 preview) is busy. Stop stray servers first.
