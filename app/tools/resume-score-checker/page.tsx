import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { ResumeScoreChecker } from '@/components/tools/resume-score-checker'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Free Resume Score Checker: Keyword Fit vs Job Description',
  description:
    'Paste a job description and a resume to check keyword fit instantly in your browser. Free, private, no upload — and an honest explanation of what keyword scores miss.',
  path: '/tools/resume-score-checker',
  keywords: ['resume score checker', 'free resume checker', 'resume keyword checker', 'ATS resume score'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Tools', path: '/tools/resume-score-checker' },
  { name: 'Resume score checker', path: '/tools/resume-score-checker' },
]

const faqs = [
  { q: 'Is this resume score checker free?', a: 'Yes. Paste a job description and resume text and the keyword-fit score is calculated instantly in your browser. Nothing is uploaded or stored.' },
  { q: 'How is the score calculated?', a: 'The tool extracts the most frequent meaningful keywords from the job description and checks how many appear in the resume text. It is simple keyword overlap — not an AI evaluation.' },
  { q: 'What does a keyword score miss?', a: 'Context, seniority, evidence and synonyms. A resume can contain every keyword and still be a weak fit, or use different words for the same experience and score low. That is why HireOnto scores fit with written reasoning and interviews the shortlist.' },
  { q: 'Should we reject candidates with a low score?', a: 'No. Treat keyword fit as a prompt to look closer, never as an automatic rejection. Human recruiters should make final decisions with full context.' },
]

export default function ResumeScoreCheckerPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero crumbs={crumbs} eyebrow="Free tool" title="Resume score checker"
        description="Paste a job description and a resume to see keyword fit, matched terms and missing terms — instantly, privately, in your browser. Then read the honest part: what a keyword score cannot tell you about a candidate." />
      <Section eyebrow="Try it" title="Check keyword fit">
        <ResumeScoreChecker />
      </Section>
      <Section eyebrow="Beyond keywords" title="Why keyword fit is only the first signal">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>Keyword matching is how screening started, and it still breaks in predictable ways: candidates stuff terms they cannot defend, strong candidates describe the same work in different words, and nobody can tell from a percentage whether the experience was owned or merely nearby.</p>
          <p><Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">AI resume screening</Link> in HireOnto parses each resume into a structured profile, scores candidate–role fit against the job description with written reasoning, flags duplicates and shortlists above a threshold you set. <Link href="/product/ai-interviews" className="font-semibold text-ink underline">Tovia then interviews</Link> the shortlist by voice, so claims on paper get probed with follow-up questions. Recruiters keep the final decision — see <Link href="/ai-hiring-compliance" className="font-semibold text-ink underline">how the guardrails work</Link>.</p>
        </div>
      </Section>
      <Section eyebrow="Keep exploring" title="Related guides">
        <RelatedLinks links={[
          { href: '/ai-interview-software', label: 'AI interview software guide', desc: 'Questions, voice interviews, proctoring, pricing.' },
          { href: '/automated-candidate-screening', label: 'Automated candidate screening', desc: 'From application pile to evidence-backed shortlist.' },
          { href: '/pricing', label: 'HireOnto pricing', desc: 'Published plans from $499/month.' },
        ]} />
      </Section>
      <FaqSection items={faqs} />
    </>
  )
}
