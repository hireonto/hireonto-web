# HireOnto Website

The public marketing site for HireOnto: product and solution pages, and a demo-request form that accepts business emails only and verifies them with a one-time code before sales is notified. Logging in sends people to the portal (app.hireonto.com).

Start here: [WORKLIST.md](../WORKLIST.md) · [phases](../phases/README.md) · [decisions](decisions/) · project README: [README.md](../README.md)

## The one number

**10 paying companies running AI interviews on HireOnto by 31 March 2027.** (Set by the owner, 2026-11-29.)

## Rules

**1. Read the Next.js guide in node_modules/next/dist/docs/ before writing code.** This is Next 16 with breaking changes (see AGENTS.md).

**2. Never commit real keys.** `.env.example` holds blank placeholders only; real values live in `.env.local` and Vercel.

**3. `DEMO_OTP_SECRET` is required in production.** lib/demo-store.ts throws without it.

**4. Demo endpoints stay rate-limited and business-email-only.** app/api/demo/* with lib/kv.ts.

## Checks the gate runs

`npx next typegen && npx tsc --noEmit --incremental false` · `npx eslint app components lib`

## Phases

| # | Phase | Done means |
|---|---|---|
| 01 | [seo-and-analytics](../phases/phase-01-seo-and-analytics/scope.md) | Every sitemap page indexable on https://hireonto.com with canonical, share image and JSON-LD; GA4 and Ahrefs on every page; previews noindex |
