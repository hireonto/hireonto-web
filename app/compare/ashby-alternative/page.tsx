import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, CompareTable, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Ashby Alternative for AI Screening & Voice Interviews',
  description:
    'Ashby is an all-in-one ATS with sourcing, scheduling and analytics, priced by company size. Compare it with HireOnto AI resume screening, 24/7 voice interviews and published pricing from $499/month.',
  path: '/compare/ashby-alternative',
  keywords: ['Ashby alternative', 'Ashby ATS alternative', 'AI screening software', 'AI voice interview software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/ashby-alternative' },
  { name: 'Ashby alternative', path: '/compare/ashby-alternative' },
]

const reasons = [
  { title: 'Your bottleneck is screening volume', body: 'Ashby organises the pipeline well. If the pain is hundreds of applications nobody can read and first-interview fast enough, an AI screening and voice-interview layer solves a different problem.' },
  { title: 'You want interviews in the core plan', body: 'HireOnto Growth bundles resume screening, 500 AI interview minutes and standard proctoring in one published $499/month plan, rather than treating AI interviewing as a separate add-on.' },
  { title: 'You need evidence for every shortlist', body: 'Onric explains each fit score in writing and Tovia produces an explainable evaluation report, so hiring managers can challenge the reasoning instead of trusting a rank.' },
]

const rows: [string, string, string][] = [
  ['Core job', 'AI screening, voice interviews, coding rounds, proctoring and scheduling', 'All-in-one ATS: applicant tracking, sourcing CRM, scheduling and analytics'],
  ['Published entry price', 'Growth $499/month', 'Foundations from $300/month for 1–10 employees, rising with company size to $900/month at 76–100 employees'],
  ['Pricing basis', 'By plan and AI interview minutes: Growth $499/month, Scale $1,499/month, Enterprise custom', 'By total company headcount on Foundations; Plus and Enterprise are custom quotes'],
  ['AI screening model', 'Included: Onric parses, scores fit with reasoning, shortlists and flags duplicates', 'AI-assisted application review runs on AI credits; confirm current credit allowances with Ashby'],
  ['AI voice interviews', 'Tovia interviews 24/7 with adaptive follow-ups; chat fallback if voice is unavailable', 'AI interviewer and AI notetaker are paid add-ons; confirm current availability and pricing with Ashby'],
  ['Analytics', 'Explainable candidate reports with strengths, concerns, transcript and integrity context', 'Recruiting analytics and custom reporting are a core Ashby strength'],
  ['Final decisions', 'Human recruiters retain final hiring decisions', 'Human hiring teams remain responsible for hiring decisions'],
]

const faqs = [
  { q: 'Is HireOnto a replacement for Ashby?', a: 'Not like-for-like. Ashby is an all-in-one ATS covering sourcing, pipelines, scheduling and analytics. HireOnto focuses on the screening and first-interview layer: resume fit scoring, 24/7 AI voice interviews, proctoring, coding rounds and explainable reports. Teams choose based on which bottleneck hurts more.' },
  { q: 'How does pricing compare?', a: 'Ashby Foundations is priced by company size, from $300/month for 1–10 employees to $900/month for 76–100 employees, with larger plans on custom quotes and AI interviewing as an add-on. HireOnto Growth is $499/month with screening, 500 AI interview minutes and standard proctoring included. Scale is $1,499/month.' },
  { q: 'When is Ashby the better choice?', a: 'Ashby is a strong fit if you mainly need one modern system for sourcing, pipeline tracking, interview scheduling and recruiting analytics, especially for a growing in-house team that values reporting.' },
  { q: 'Does HireOnto make the final hiring decision?', a: 'No. Onric screens and Tovia interviews, but human recruiters retain final hiring decisions and can override the AI at every stage.' },
]

export default function AshbyAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero crumbs={crumbs} eyebrow="Compare" title="An Ashby alternative when screening is the bottleneck"
        description="Ashby is a modern all-in-one ATS: sourcing, pipelines, scheduling and analytics in one system, priced by company size. HireOnto starts where application volume overwhelms the team — Onric screens every resume with explained fit scores, Tovia runs structured voice interviews 24/7, and proctoring and coding rounds sit in the same subscription. If your problem is too many applicants and too few recruiter hours, that difference is the comparison that matters." />
      <Section eyebrow="Why compare" title="Why teams look for an Ashby alternative"><CardGrid items={reasons} /></Section>
      <Section eyebrow="Side by side" title="HireOnto vs Ashby">
        <CompareTable competitor="Ashby" rows={rows} note="Ashby figures are from public pricing reporting checked December 2026: Foundations $300/month for 1–10 employees rising to $900/month for 76–100 employees (annual billing discounted), Plus and Enterprise on custom quotes; AI-assisted review uses AI credits and the AI interviewer/notetaker are paid add-ons. HireOnto figures are from hireonto.com/pricing. Features and pricing change — confirm current details with each vendor. Last updated: December 2026." />
      </Section>
      <Section eyebrow="Honest fit" title="Pipeline first, or screening first?">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>An ATS answers “where is this candidate in our process, and how is our funnel performing?” It does not, by itself, answer “which of these 400 applicants should we interview first, and why?” That second question is where recruiter time disappears — reading resumes, scheduling screens, repeating the same first-round questions.</p>
          <p>HireOnto is built for that second question: <Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">AI resume screening</Link> with written reasoning, <Link href="/product/ai-interviews" className="font-semibold text-ink underline">structured voice interviews</Link> candidates complete in a self-paced window, and <Link href="/product/evaluation" className="font-semibold text-ink underline">explainable reports</Link> your team can defend. Read the full <Link href="/ai-interview-software" className="font-semibold text-ink underline">AI interview software guide</Link>, compare <Link href="/pricing" className="font-semibold text-ink underline">published pricing</Link>, or <Link href="/demo" className="font-semibold text-ink underline">book a demo</Link> before deciding.</p>
          <p>Choose Ashby if a broad ATS with sourcing and analytics in one system is the priority. Choose HireOnto if screening depth, voice interviews and integrity evidence in one published-price subscription matter more.</p>
        </div>
      </Section>
      <Section eyebrow="Keep comparing" title="Related comparisons and guides">
        <RelatedLinks links={[
          { href: '/compare/greenhouse-alternative', label: 'Greenhouse alternative', desc: 'Structured ATS vs AI screening and voice interviews.' },
          { href: '/compare/workable-alternative', label: 'Workable alternative', desc: 'ATS-first vs screening-first, compared.' },
          { href: '/tools/resume-score-checker', label: 'Free resume score checker', desc: 'Check keyword fit between a resume and a job description.' },
        ]} />
      </Section>
      <FaqSection items={faqs} />
    </>
  )
}
