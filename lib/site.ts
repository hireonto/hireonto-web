import { products } from './products'
import { solutions } from './solutions'

/**
 * Canonical site origin. Production must always be https://hireonto.com so
 * sitemap, robots, canonicals, OG URLs and JSON-LD never emit http:// URLs
 * (a misconfigured NEXT_PUBLIC_SITE_URL previously did exactly that).
 * Localhost stays http for local development.
 */
function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.NODE_ENV === 'production'
        ? 'https://hireonto.com'
        : 'http://localhost:3002')
  try {
    const url = new URL(raw)
    const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
    if (!isLocal) {
      url.protocol = 'https:'
      // Canonical host is the apex domain, not www.
      if (url.hostname === 'www.hireonto.com') url.hostname = 'hireonto.com'
      url.port = ''
    }
    return url.origin
  } catch {
    return 'https://hireonto.com'
  }
}

export const site = {
  name: 'HireOnto',
  tagline: 'AI hiring platform — screen, interview and decide with confidence',
  description:
    'HireOnto is an end-to-end AI hiring platform: resume screening, AI voice interviews, coding rounds, proctoring, explainable evaluations and scheduling — with your recruiters in control.',
  url: resolveSiteUrl(),
  /** Recruiter app login page (all "Sign in" links point here). */
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL ?? 'https://app.hireonto.com/login',
  /** Public contact address shown on legal pages. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  copyrightYear: 2026,
} as const

export const nav = [
  { href: '/features', label: 'Platform' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/security', label: 'Security' },
  { href: '/faq', label: 'FAQ' },
  { href: '/try-free', label: 'Try free' },
] as const

export const footerLegal = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/cookies', label: 'Cookies' },
  { href: '/about', label: 'About' },
  { href: '/founder', label: 'Founder' },
] as const


/** Header dropdowns + footer columns. */
export const menus = [
  {
    label: 'Product',
    items: [
      { href: '/agents', label: 'AI agents', desc: 'Meet Onric & Tovia', icon: 'ai-hiring-agent' as const },
      { href: '/features', label: 'Platform overview', desc: 'Every screen, from job setup to decision' },
      ...products.map((p) => ({ href: `/product/${p.slug}`, label: p.name, desc: p.eyebrow, icon: p.icon })),
    ],
  },
  {
    label: 'Solutions',
    items: solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name, desc: s.title, icon: s.icon })),
  },
  {
    label: 'Resources',
    items: [
      { href: '/how-it-works', label: 'How it works', desc: 'The hiring flow in 6 steps' },
      { href: '/blog', label: 'Blog', desc: 'Guides for teams hiring with AI' },
      { href: '/ai-interview-software-pricing', label: 'AI interview pricing guide', desc: 'Cost models, explained' },
      { href: '/ai-resume-screening-software', label: 'AI resume screening software', desc: 'Fit scores with reasoning' },
      { href: '/automated-candidate-screening', label: 'Automated candidate screening', desc: 'Screening plus voice interviews' },
      { href: '/ai-hiring-compliance', label: 'AI hiring compliance', desc: 'Human-in-the-loop by design' },
      { href: '/compare/hirevue-alternative', label: 'HireVue alternative', desc: 'Published pricing, compared' },
      { href: '/compare/paradox-alternative', label: 'Paradox alternative', desc: 'Conversations vs voice interviews' },
      { href: '/compare/ribbon-alternative', label: 'Ribbon alternative', desc: 'Minutes vs interviews compared' },
      { href: '/ai-interview-software', label: 'AI interview software guide', desc: 'Questions, voice, proctoring, pricing' },
      { href: '/tools/resume-score-checker', label: 'Free resume score checker', desc: 'Keyword fit, no upload' },
      { href: '/compare/workable-alternative', label: 'Workable alternative', desc: 'ATS-first vs screening-first' },
      { href: '/compare/greenhouse-alternative', label: 'Greenhouse alternative', desc: 'Published pricing, compared' },
      { href: '/compare/ashby-alternative', label: 'Ashby alternative', desc: 'All-in-one ATS vs screening-first' },
      { href: '/compare/lever-alternative', label: 'Lever alternative', desc: 'ATS plus CRM vs screening-first' },
      { href: '/security', label: 'Security', desc: 'Tenant isolation, audit logs, retention' },
      { href: '/faq', label: 'FAQ', desc: 'Answers to common questions' },
      { href: '/about', label: 'About', desc: 'Why we built HireOnto' },
    ],
  },
] as const
