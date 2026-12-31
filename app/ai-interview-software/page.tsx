import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'AI Interview Software: Screening, Voice Interviews & Pricing',
  description:
    'A practical guide to AI interview software: structured questions, voice interviews, proctoring, compliance and pricing models — and how HireOnto combines screening with 24/7 voice interviews from $499/month.',
  path: '/ai-interview-software',
  keywords: ['AI interview software', 'AI voice interview software', 'AI interview platform', 'best AI interview software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'AI interview software', path: '/ai-interview-software' },
]

const pillars = [
  { title: '1. Screen before you interview', body: 'Interview time is the expensive resource. Onric parses every resume, scores candidate–role fit with written reasoning and shortlists above your threshold, so voice minutes go to candidates who already match.' },
  { title: '2. Structure the interview', body: 'Same core questions, same rubric, adaptive follow-ups. Tovia interviews 24/7 in a self-paced window, candidates always know they speak with AI, and chat fallback keeps the same evaluation if voice is unavailable.' },
  { title: '3. Explain every score', body: 'A rank without reasoning cannot be defended. HireOnto reports show strengths, concerns, transcript and integrity context — and human recruiters retain final hiring decisions.' },
]

const faqs = [
  { q: 'What is AI interview software?', a: 'Software that runs or supports first-round candidate interviews with AI — asking structured questions, adapting follow-ups to answers, and producing scored, explainable evaluations for human recruiters to review.' },
  { q: 'How much does AI interview software cost?', a: 'Models vary: per interview, per minute, per seat or quote-only enterprise contracts. HireOnto publishes Growth at $499/month with 500 AI interview minutes and Scale at $1,499/month with 3,000 minutes. See the pricing guide for the full comparison.' },
  { q: 'Does AI interview software replace recruiters?', a: 'No. In HireOnto, AI screens and interviews and produces evidence; recruiters override, advance and make final hiring decisions.' },
  { q: 'What should we check before buying?', a: 'Where questions come from, whether you can see the rubric, how scores are explained, candidate disclosure, proctoring restraint, pricing at your real volume, and how easily a human can override the outcome.' },
]

export default function AiInterviewSoftwarePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title="AI interview software, explained without the hype"
        description="AI interview software promises to give every qualified candidate a consistent first round. The good versions do three things well: screen before interviewing, structure the questions and rubric, and explain every score so a human can defend the decision. This hub collects HireOnto's guides on each part — questions, voice interviews, proctoring, compliance, pricing and comparisons." />
      <Section eyebrow="The model" title="How HireOnto approaches AI interviews"><CardGrid items={pillars} /></Section>
      <Section eyebrow="Start here" title="The AI interview cluster">
        <RelatedLinks links={[
          { href: '/blog/ai-interview-questions-structured-ai-interviews', label: 'AI interview questions', desc: 'How structured AI interviews combine core questions with adaptive follow-ups.' },
          { href: '/product/ai-interviews', label: 'AI voice interviews', desc: 'How Tovia runs 24/7 first rounds with chat fallback.' },
          { href: '/ai-interview-software-pricing', label: 'AI interview software pricing', desc: 'Per interview, per minute, per seat or quote-only — explained.' },
          { href: '/blog/how-ai-interview-proctoring-works', label: 'How AI interview proctoring works', desc: 'Integrity signals as context for humans, not automatic rejection.' },
          { href: '/ai-hiring-compliance', label: 'AI hiring compliance', desc: 'Disclosure, explainable scores and human final decisions.' },
          { href: '/blog/ai-voice-interviews-for-high-volume-hiring', label: 'Voice interviews for high-volume hiring', desc: 'Same-day first rounds when applications spike.' },
        ]} />
      </Section>
      <Section eyebrow="Compare" title="Compare HireOnto with the alternatives">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            Evaluating a specific vendor? Read the honest comparisons:{' '}
            <Link href="/compare/hirevue-alternative" className="font-semibold text-ink underline">HireVue alternative</Link>,{' '}
            <Link href="/compare/paradox-alternative" className="font-semibold text-ink underline">Paradox alternative</Link>,{' '}
            <Link href="/compare/ribbon-alternative" className="font-semibold text-ink underline">Ribbon alternative</Link>,{' '}
            <Link href="/compare/workable-alternative" className="font-semibold text-ink underline">Workable alternative</Link>,{' '}
            <Link href="/compare/greenhouse-alternative" className="font-semibold text-ink underline">Greenhouse alternative</Link> and{' '}
            <Link href="/compare/ashby-alternative" className="font-semibold text-ink underline">Ashby alternative</Link> and{' '}
            <Link href="/compare/lever-alternative" className="font-semibold text-ink underline">Lever alternative</Link>.
            Each one names where the other product may still be the right choice.
          </p>
          <p>
            Not ready for a demo? Try the free{' '}
            <Link href="/tools/resume-score-checker" className="font-semibold text-ink underline">resume score checker</Link>{' '}
            to see keyword fit between a resume and a job description, then read{' '}
            <Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">how AI resume screening goes beyond keywords</Link>.
          </p>
        </div>
      </Section>
      <FaqSection items={faqs} />
    </>
  )
}
