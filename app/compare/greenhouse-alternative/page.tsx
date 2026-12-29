import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, CompareTable, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Greenhouse Alternative for AI Screening & Voice Interviews',
  description:
    'Greenhouse is a structured-hiring ATS sold on custom quotes. Compare it with HireOnto AI resume screening, 24/7 voice interviews and published pricing from $499/month.',
  path: '/compare/greenhouse-alternative',
  keywords: ['Greenhouse alternative', 'Greenhouse ATS alternative', 'AI screening software', 'structured hiring software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/greenhouse-alternative' },
  { name: 'Greenhouse alternative', path: '/compare/greenhouse-alternative' },
]

const reasons = [
  { title: 'You want published pricing', body: 'HireOnto Growth is $499/month and Scale is $1,499/month, published on the website. You can model cost before any sales call.' },
  { title: 'Screening volume is the pain', body: 'Onric scores every resume against the job description with written reasoning, and Tovia interviews the shortlist 24/7 — the first round stops depending on recruiter calendars.' },
  { title: 'You are a staffing, RPO or high-volume team', body: 'HireOnto workflows are built for agencies and high-volume hiring, where evidence-backed shortlists matter as much as pipeline tracking.' },
]

const rows: [string, string, string][] = [
  ['Core job', 'AI screening, voice interviews, coding rounds, proctoring and scheduling', 'Structured-hiring ATS: pipelines, interview kits, scorecards, reporting'],
  ['Pricing model', 'Published: Growth $499/month, Scale $1,499/month, Enterprise custom', 'Custom annual quote; no published price list'],
  ['Resume screening', 'Included: fit score 0–100 with written reasoning, threshold shortlist, duplicate detection', 'Resume parsing and matching features by plan; confirm current AI screening scope with Greenhouse'],
  ['AI voice interviews', 'Tovia runs structured voice interviews 24/7 with adaptive follow-ups and chat fallback', 'Confirm current voice-interview availability and plan terms with Greenhouse'],
  ['Proctoring and coding', 'Standard proctoring on Growth; AI coding + integrity timeline on Scale', 'Assessments typically via integrations; confirm current options'],
  ['Integrations', 'Google Calendar, Google Meet, Microsoft Teams, email and phone workflows', 'Large integration ecosystem is a Greenhouse strength'],
  ['Final decisions', 'Human recruiters retain final hiring decisions', 'Human hiring teams remain responsible for hiring decisions'],
]

const faqs = [
  { q: 'Is HireOnto a full Greenhouse replacement?', a: 'Not like-for-like. Greenhouse is a structured-hiring ATS with deep pipeline, scorecard and integration features. HireOnto focuses on AI screening and first-round voice interviews with explainable evidence. Some teams would keep an ATS and add screening; others with a screening bottleneck may start with HireOnto.' },
  { q: 'How does pricing compare?', a: 'Greenhouse sells on custom annual quotes across its plan tiers, with no published prices. HireOnto publishes Growth at $499/month and Scale at $1,499/month, so cost can be modelled before a sales conversation.' },
  { q: 'When is Greenhouse the better choice?', a: 'Greenhouse is a strong fit for larger in-house teams that need structured hiring governance, scorecards, approvals, reporting and a broad integration ecosystem across the whole pipeline.' },
  { q: 'Does the AI decide who gets hired?', a: 'No. HireOnto screens, interviews and explains its evidence. Human recruiters retain final hiring decisions and can override the AI.' },
]

export default function GreenhouseAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero crumbs={crumbs} eyebrow="Compare" title="A Greenhouse alternative with published pricing"
        description="Greenhouse built its name on structured hiring — interview kits, scorecards and disciplined pipelines — and sells on custom quotes. HireOnto attacks a different bottleneck: too many resumes, too few recruiter hours. Onric screens and explains, Tovia interviews by voice 24/7, and pricing is published from $499/month. The right choice depends on whether your pain is pipeline governance or screening volume." />
      <Section eyebrow="Why compare" title="Why teams look for a Greenhouse alternative"><CardGrid items={reasons} /></Section>
      <Section eyebrow="Side by side" title="HireOnto vs Greenhouse">
        <CompareTable competitor="Greenhouse" rows={rows} note="Greenhouse positioning is from public product and pricing reporting checked December 2026: structured-hiring ATS, plan tiers sold on custom annual quotes with no published price list. HireOnto figures are from hireonto.com/pricing. Features and pricing change — confirm current details, including AI screening and voice-interview availability, with each vendor. Last updated: December 2026." />
      </Section>
      <Section eyebrow="Honest fit" title="Governance first, or volume first?">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>Structured hiring and AI screening solve different problems. Scorecards make human interviews comparable. AI screening makes the top of the funnel survivable when hundreds of applications arrive for one role and every candidate deserves a consistent first look.</p>
          <p>HireOnto combines that first look with a structured first interview: <Link href="/automated-candidate-screening" className="font-semibold text-ink underline">automated candidate screening</Link>, <Link href="/blog/ai-interview-questions-structured-ai-interviews" className="font-semibold text-ink underline">structured AI interview questions</Link> with adaptive follow-ups, and <Link href="/ai-hiring-compliance" className="font-semibold text-ink underline">human-in-the-loop guardrails</Link> — candidates know they speak with AI, scores come with reasoning, and recruiters decide.</p>
          <p>Choose Greenhouse for enterprise pipeline governance and integrations. Choose HireOnto when screening and first-round interviews are the constraint and published pricing matters. Our <Link href="/ai-interview-software-pricing" className="font-semibold text-ink underline">pricing guide</Link> explains the cost models across the market.</p>
        </div>
      </Section>
      <Section eyebrow="Keep comparing" title="Related comparisons and guides">
        <RelatedLinks links={[
          { href: '/compare/workable-alternative', label: 'Workable alternative', desc: 'ATS-first vs screening-first, compared.' },
          { href: '/compare/ribbon-alternative', label: 'Ribbon alternative', desc: 'Minutes vs interviews at the same $499 start.' },
          { href: '/ai-interview-software', label: 'AI interview software guide', desc: 'The full cluster: questions, pricing, compliance.' },
        ]} />
      </Section>
      <FaqSection items={faqs} />
    </>
  )
}
