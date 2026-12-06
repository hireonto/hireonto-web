# 0001 - Next.js 16 App Router site on Vercel

**Status:** Accepted · 2026-11-29 (recorded from the existing code)

**Applies to:** app/, components/, lib/, next.config.ts

## Context

The marketing site needs fast static pages, good SEO and a small server API for verified demo requests.

## Decision

- Next 16 App Router, React 19, Tailwind v4, framer-motion, zod.
- Demo flow in app/api/demo/{request-code,verify-code,submit}; one-time codes and rate limits in Upstash Redis (in-memory locally); mail through Resend or SMTP (lib/mail.ts).
- Security headers and `/contact` to `/demo` redirect in next.config.ts. Strict TypeScript.

## Consequences

No tests; typecheck and ESLint are the gate checks. `LayoutProps` route types are generated, so the typecheck runs `next typegen` first.

## Alternatives considered

- **A static site generator**: not chosen; the demo flow needs server routes.
