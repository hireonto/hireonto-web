import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, CompareTable, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Workable Alternative for AI Screening & Voice Interviews',
  description:
    'Workable is an ATS-first platform from $299/month for small teams, with AI screening on credits. Compare it with HireOnto AI screening, voice interviews and proctoring from $499/month.',
  path: '/compare/workable-alternative',
  keywords: ['Workable alternative', 'Workable AI screening alternative', 'AI voice interview software', 'ATS vs AI hiring platform'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/workable-alternative' },
  { name: 'Workable alternative', path: '/compare/workable-alternative' },
]

const reasons = [
  { title: 'Your bottleneck is screening, not tracking', body: 'If applicants already reach you but recruiters cannot read and first-interview them fast enough, an AI screening and voice-interview layer matters more than another pipeline view.' },
  { title: 'You want interviews included, not metered separately', body: 'HireOnto Growth bundles resume screening, 500 AI interview minutes and standard proctoring in one published $499/month plan.' },
  { title: 'You need evidence for every shortlist', body: 'Onric explains each fit score in writing and Tovia produces an explainable evaluation report, so hiring managers can challenge the reasoning instead of trusting a rank.' },
]

const rows: [string, string, string][] = [
  ['Core job', 'AI screening, voice interviews, coding rounds, proctoring and scheduling', 'Applicant tracking system with sourcing, pipeline management and HR tools'],
  ['Published entry price', 'Growth $499/month', 'Standard from $299/month billed annually for 1–20 employees; price rises with company size'],
  ['AI screening model', 'Included: Onric parses, scores fit with reasoning, shortlists and flags duplicates', 'AI agents run on credits; screening uses credits, with extra packs sold separately'],
  ['AI voice interviews', 'Tovia interviews 24/7 with adaptive follow-ups; chat fallback if voice is unavailable', 'Video interviews are a Standard add-on / included on higher tiers; confirm current AI interview availability with Workable'],
  ['Proctoring and coding', 'Standard proctoring on Growth; AI coding + integrity timeline on Scale ($1,499/month)', 'Assessments are a Standard add-on / included on higher tiers'],
  ['Higher tiers', 'Scale $1,499/month: unlimited jobs, 3,000 minutes, multi-round pipelines', 'Premier from $599/month and Enterprise from $719/month for 1–20 employees, billed annually'],
  ['Final decisions', 'Human recruiters retain final hiring decisions', 'Human hiring teams remain responsible for hiring decisions'],
]

const faqs = [
  { q: 'Is HireOnto a replacement for Workable?', a: 'Not like-for-like. Workable is an ATS-first platform for sourcing and tracking. HireOnto focuses on the screening and first-interview layer: resume fit scoring, 24/7 AI voice interviews, proctoring, coding rounds and explainable reports. Teams choose based on which bottleneck hurts more.' },
  { q: 'How does pricing compare?', a: 'Workable Standard starts at $299/month billed annually for companies with 1–20 employees and rises with headcount; AI screening runs on credits. HireOnto Growth is $499/month for 2 active jobs and 500 AI interview minutes with screening and standard proctoring included. Scale is $1,499/month.' },
  { q: 'When is Workable the better choice?', a: 'Workable is a strong fit if you mainly need an ATS: job posting, sourcing, pipeline tracking, referrals and HR workflows in one system, especially for a small team at the entry price.' },
  { q: 'Does HireOnto make the final hiring decision?', a: 'No. Onric screens and Tovia interviews, but human recruiters retain final hiring decisions and can override the AI at every stage.' },
]

export default function WorkableAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero crumbs={crumbs} eyebrow="Compare" title="A Workable alternative when screening is the bottleneck"
        description="Workable is an ATS-first platform: sourcing, pipelines and tracking, with AI screening metered in credits. HireOnto starts one step later and goes deeper — Onric screens every resume with explained fit scores, Tovia runs structured voice interviews 24/7, and proctoring and coding rounds sit in the same subscription. If your problem is too many applicants and too few recruiter hours, that difference is the comparison that matters." />
      <Section eyebrow="Why compare" title="Why teams look for a Workable alternative"><CardGrid items={reasons} /></Section>
      <Section eyebrow="Side by side" title="HireOnto vs Workable">
        <CompareTable competitor="Workable" rows={rows} note="Workable figures are from public pricing reporting checked December 2026 for the 1–20 employee band: Standard $299/month billed annually ($360 monthly), Premier $599/month, Enterprise $719/month; AI screening uses credits with extra packs sold separately; texting, video interviews and assessments are Standard add-ons. HireOnto figures are from hireonto.com/pricing. Features and pricing change — confirm current details with each vendor. Last updated: December 2026." />
      </Section>
      <Section eyebrow="Honest fit" title="ATS first, or screening first?">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>An ATS answers “where is this candidate in our process?” It does not, by itself, answer “which of these 400 applicants should we interview first, and why?” That second question is where recruiter time disappears — reading resumes, scheduling screens, repeating the same first-round questions.</p>
          <p>HireOnto is built for that second question: <Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">AI resume screening</Link> with written reasoning, <Link href="/product/ai-interviews" className="font-semibold text-ink underline">structured voice interviews</Link> candidates complete in a self-paced window, and <Link href="/product/evaluation" className="font-semibold text-ink underline">explainable reports</Link> your team can defend. See the full <Link href="/ai-interview-software" className="font-semibold text-ink underline">AI interview software guide</Link> or compare <Link href="/pricing" className="font-semibold text-ink underline">published pricing</Link> before deciding.</p>
          <p>Choose Workable if a broad ATS and HR toolkit at an entry price is the priority. Choose HireOnto if screening depth, voice interviews and integrity evidence in one published-price subscription matter more.</p>
        </div>
      </Section>
      <Section eyebrow="Keep comparing" title="Related comparisons and guides">
        <RelatedLinks links={[
          { href: '/compare/greenhouse-alternative', label: 'Greenhouse alternative', desc: 'Structured ATS vs AI screening and voice interviews.' },
          { href: '/compare/hirevue-alternative', label: 'HireVue alternative', desc: 'Enterprise interview platform vs published pricing.' },
          { href: '/tools/resume-score-checker', label: 'Free resume score checker', desc: 'Check keyword fit between a resume and a job description.' },
        ]} />
      </Section>
      <FaqSection items={faqs} />
    </>
  )
}
