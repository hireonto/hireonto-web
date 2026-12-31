import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, CompareTable, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Lever Alternative for AI Screening & Voice Interviews',
  description:
    'Lever is an ATS plus recruiting CRM priced by company headcount on custom quotes. Compare it with HireOnto AI resume screening, 24/7 voice interviews and published pricing from $499/month.',
  path: '/compare/lever-alternative',
  keywords: ['Lever alternative', 'Lever ATS alternative', 'AI screening software', 'AI voice interview software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/lever-alternative' },
  { name: 'Lever alternative', path: '/compare/lever-alternative' },
]

const reasons = [
  { title: 'Your bottleneck is screening, not tracking', body: 'Lever tracks candidates and nurtures pipelines well. If the pain is hundreds of applications nobody can read and first-interview fast enough, an AI screening and voice-interview layer solves a different problem.' },
  { title: 'You want published pricing', body: 'Lever does not publish prices — every contract is a custom quote based on total company headcount. HireOnto Growth is a published $499/month with screening, 500 AI interview minutes and standard proctoring included.' },
  { title: 'You need evidence for every shortlist', body: 'Onric explains each fit score in writing and Tovia produces an explainable evaluation report, so hiring managers can challenge the reasoning instead of trusting a rank.' },
]

const rows: [string, string, string][] = [
  ['Core job', 'AI screening, voice interviews, coding rounds, proctoring and scheduling', 'ATS plus recruiting CRM: applicant tracking, candidate nurturing, scorecards and analytics'],
  ['Published entry price', 'Growth $499/month, published on hireonto.com/pricing', 'No published price list; custom quotes only'],
  ['Pricing basis', 'By plan and AI interview minutes: Growth $499/month, Scale $1,499/month, Enterprise custom', 'By total company headcount; public buyer data puts the median contract around $15,400/year'],
  ['AI screening model', 'Included: Onric parses, scores fit with reasoning, shortlists and flags duplicates', 'Application review is primarily recruiter-led, with AI features varying by package; confirm current AI scope with Lever'],
  ['AI voice interviews', 'Tovia interviews 24/7 with adaptive follow-ups; chat fallback if voice is unavailable', 'No built-in AI voice interviewer in the core ATS; first rounds are scheduled with humans or separate tools'],
  ['Candidate nurturing', 'Focused on screening and first interviews, not long-term talent pools', 'Recruiting CRM and nurture campaigns are a core Lever strength'],
  ['Final decisions', 'Human recruiters retain final hiring decisions', 'Human hiring teams remain responsible for hiring decisions'],
]

const faqs = [
  { q: 'Is HireOnto a replacement for Lever?', a: 'Not like-for-like. Lever is an ATS plus recruiting CRM covering pipelines, nurturing, scorecards and analytics. HireOnto focuses on the screening and first-interview layer: resume fit scoring, 24/7 AI voice interviews, proctoring, coding rounds and explainable reports. Teams choose based on which bottleneck hurts more.' },
  { q: 'How does pricing compare?', a: 'Lever does not publish prices; contracts are custom quotes based on total company headcount, and public buyer data checked in December 2026 puts the median contract around $15,400/year, with a 200-employee company at roughly $12,240/year after negotiation. HireOnto Growth is $499/month published, with screening, 500 AI interview minutes and standard proctoring included. Scale is $1,499/month.' },
  { q: 'When is Lever the better choice?', a: 'Lever is a strong fit if you mainly need one system for applicant tracking plus a recruiting CRM — talent pools, nurture campaigns and pipeline reporting — especially for an in-house team building long-term candidate relationships.' },
  { q: 'Does HireOnto make the final hiring decision?', a: 'No. Onric screens and Tovia interviews, but human recruiters retain final hiring decisions and can override the AI at every stage.' },
]

export default function LeverAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero crumbs={crumbs} eyebrow="Compare" title="A Lever alternative when screening is the bottleneck"
        description="Lever is a well-regarded ATS plus recruiting CRM: pipelines, talent pools, nurture campaigns and analytics in one system, priced by company headcount on custom quotes. HireOnto starts where application volume overwhelms the team — Onric screens every resume with explained fit scores, Tovia runs structured voice interviews 24/7, and proctoring and coding rounds sit in the same published-price subscription. If your problem is too many applicants and too few recruiter hours, that difference is the comparison that matters." />
      <Section eyebrow="Why compare" title="Why teams look for a Lever alternative"><CardGrid items={reasons} /></Section>
      <Section eyebrow="Side by side" title="HireOnto vs Lever">
        <CompareTable competitor="Lever" rows={rows} note="Lever figures are from public buyer-data reporting checked December 2026: Lever publishes no price list, contracts are custom quotes based on total company headcount, the median reported contract is around $15,400/year and a 200-employee company around $12,240/year after negotiation, with implementation typically extra. HireOnto figures are from hireonto.com/pricing. Features and pricing change — confirm current details with each vendor. Last updated: December 2026." />
      </Section>
      <Section eyebrow="Honest fit" title="Pipeline first, or screening first?">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>An ATS answers “where is this candidate in our process, and how is our funnel performing?” It does not, by itself, answer “which of these 400 applicants should we interview first, and why?” That second question is where recruiter time disappears — reading resumes, scheduling screens, repeating the same first-round questions.</p>
          <p>HireOnto is built for that second question: <Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">AI resume screening</Link> with written reasoning, <Link href="/product/ai-interviews" className="font-semibold text-ink underline">structured voice interviews</Link> candidates complete in a self-paced window, and <Link href="/product/evaluation" className="font-semibold text-ink underline">explainable reports</Link> your team can defend. Read the full <Link href="/ai-interview-software" className="font-semibold text-ink underline">AI interview software guide</Link>, compare <Link href="/pricing" className="font-semibold text-ink underline">published pricing</Link>, or <Link href="/try-free" className="font-semibold text-ink underline">try HireOnto free for 3 days</Link> on one of your own roles before deciding.</p>
          <p>Choose Lever if applicant tracking plus a recruiting CRM with nurturing in one system is the priority. Choose HireOnto if screening depth, voice interviews and integrity evidence in one published-price subscription matter more.</p>
        </div>
      </Section>
      <Section eyebrow="Keep comparing" title="Related comparisons and guides">
        <RelatedLinks links={[
          { href: '/compare/ashby-alternative', label: 'Ashby alternative', desc: 'All-in-one ATS vs screening-first, compared.' },
          { href: '/compare/greenhouse-alternative', label: 'Greenhouse alternative', desc: 'Structured ATS vs AI screening and voice interviews.' },
          { href: '/tools/resume-score-checker', label: 'Free resume score checker', desc: 'Check keyword fit between a resume and a job description.' },
        ]} />
      </Section>
      <FaqSection items={faqs} />
    </>
  )
}
