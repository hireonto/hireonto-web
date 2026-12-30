import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd, SoftwareJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'AI Resume Screening Software with Explainable Fit Scores',
  description:
    'HireOnto AI resume screening software parses every resume, scores candidate–role fit 0–100 with written reasoning, flags duplicates and auto-shortlists above your threshold. From $499/month.',
  path: '/ai-resume-screening-software',
  keywords: ['AI resume screening software', 'resume screening software', 'AI resume parser', 'candidate shortlisting software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'AI resume screening software', path: '/ai-resume-screening-software' },
]

const steps = [
  {
    title: '1. Parse every resume',
    body: 'Upload resumes in bulk. Onric, the AI hiring agent, turns each PDF into a structured, comparable candidate profile — no manual data entry, no inconsistent formats.',
  },
  {
    title: '2. Score fit with reasoning',
    body: 'Each candidate is scored 0–100 against the specific job description, with written reasoning a recruiter can read, challenge and share with a hiring manager.',
  },
  {
    title: '3. Shortlist above your threshold',
    body: 'Candidates above the threshold you set for the role are auto-shortlisted. Duplicates are flagged before they waste a submission slot, and recruiters can override in either direction.',
  },
]

const buyers = [
  {
    title: 'Staffing agencies & RPO',
    body: 'Screen for many client requisitions at once and send evidence, not piles: fit score, reasoning and an interview report in one submission package.',
  },
  {
    title: 'High-volume & campus hiring',
    body: 'When applications spike, every resume still gets the same structured screen — consistency does not depend on recruiter bandwidth that week.',
  },
  {
    title: 'Mid-market HR teams',
    body: 'A small team gets a ranked shortlist instead of an inbox. Interview minutes and human rounds go to candidates who already match the role.',
  },
]

const faqs = [
  {
    q: 'What is AI resume screening software?',
    a: 'It is software that parses resumes automatically, scores how well each candidate fits a specific job description, and shortlists the strongest matches. HireOnto does this with Onric, its AI hiring agent, and pairs every fit score with written reasoning so recruiters can see why a candidate ranked where they did.',
  },
  {
    q: 'How is this different from keyword matching in an ATS?',
    a: 'Keyword filters check whether words appear. HireOnto scores candidate–role fit against the job description and explains the score — which requirements matched, which are missing, and where to probe. The threshold is yours per role, and recruiters can override the ranking in either direction.',
  },
  {
    q: 'Does screening connect to interviews?',
    a: 'Yes. Shortlisted candidates can be invited straight into a structured AI voice interview with Tovia, which runs 24/7 and returns an explainable evaluation report. Screening and interviewing live in one pipeline instead of two disconnected tools.',
  },
  {
    q: 'How much does HireOnto resume screening cost?',
    a: 'Resume parse and shortlist are included in Growth at $499/month (2 active jobs, 500 AI interview minutes, standard proctoring). Scale is $1,499/month with unlimited jobs and 3,000 minutes. Enterprise is custom. Pricing is published — no sales call needed to check affordability.',
  },
  {
    q: 'Does the AI reject candidates on its own?',
    a: 'No. HireOnto scores, ranks and recommends; human recruiters retain final hiring decisions, can override the AI, and every override is logged. Candidates below a threshold are not auto-rejected by the platform — your team decides what happens next.',
  },
]

export default function AiResumeScreeningSoftwarePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <SoftwareJsonLd />
      <PageHero
        crumbs={crumbs}
        eyebrow="AI resume screening"
        title="AI resume screening software that explains every score"
        description="Most screening tools give you a ranked list and ask you to trust it. HireOnto parses every resume, scores candidate–role fit 0–100 against your job description, writes the reasoning in plain language, flags duplicates and auto-shortlists above a threshold you control — then flows the shortlist into structured AI voice interviews. Published pricing from $499/month, and your recruiters keep every final decision."
      />

      <Section eyebrow="How it works" title="From resume pile to ranked shortlist in three steps">
        <CardGrid items={steps} />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          The design choice that matters is explainability. A score without reasoning is a new black box for hiring
          managers to distrust; a score with reasoning becomes a calibration tool. When a client or hiring manager
          asks why one candidate made the shortlist, the answer is in the report. See the full flow on{' '}
          <Link href="/how-it-works" className="font-semibold text-ink underline">how HireOnto works</Link>, or read
          the <Link href="/product/resume-screening" className="font-semibold text-ink underline">resume screening product page</Link>.
        </p>
      </Section>

      <Section eyebrow="Who it is for" title="Built for teams where screening volume is the bottleneck">
        <CardGrid items={buyers} />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          Staffing teams can go deeper in our guide to{' '}
          <Link href="/blog/ai-resume-screening-for-staffing-agencies" className="font-semibold text-ink underline">
            AI resume screening for staffing agencies
          </Link>
          , RPO providers in our{' '}
          <Link href="/solutions/rpo" className="font-semibold text-ink underline">RPO solutions page</Link>, and
          high-volume teams in{' '}
          <Link href="/solutions/high-volume-hiring" className="font-semibold text-ink underline">high-volume hiring</Link>.
          Screening is only the first half: shortlisted candidates meet{' '}
          <Link href="/product/ai-interviews" className="font-semibold text-ink underline">Tovia, the AI voice interviewer</Link>,
          with <Link href="/product/proctoring" className="font-semibold text-ink underline">proctoring</Link> and an{' '}
          <Link href="/product/evaluation" className="font-semibold text-ink underline">explainable evaluation report</Link>{' '}
          for every interview.
        </p>
      </Section>

      <Section eyebrow="Pricing" title="Screening included, price published">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            <strong className="text-ink">Growth — $499/month:</strong> 2 active jobs, resume parse and shortlist, 500
            AI interview minutes and standard proctoring. <strong className="text-ink">Scale — $1,499/month:</strong>{' '}
            unlimited jobs, 3,000 minutes, multi-round pipelines, AI coding rounds with integrity timeline, calendar
            and call campaigns. <strong className="text-ink">Enterprise — custom</strong> for volume and custom
            policies. Compare cost models in the{' '}
            <Link href="/ai-interview-software-pricing" className="font-semibold text-ink underline">
              AI interview software pricing guide
            </Link>{' '}
            or see <Link href="/pricing" className="font-semibold text-ink underline">full HireOnto pricing</Link>.
          </p>
          <p>
            Evaluating alternatives? Our honest comparisons cover{' '}
            <Link href="/compare/hirevue-alternative" className="font-semibold text-ink underline">HireVue</Link>,{' '}
            <Link href="/compare/paradox-alternative" className="font-semibold text-ink underline">Paradox</Link> and{' '}
            <Link href="/compare/ribbon-alternative" className="font-semibold text-ink underline">Ribbon</Link> —
            including when each of them may be the better choice.
          </p>
        </div>
      </Section>

      <Section eyebrow="Keep reading" title="Related guides">
        <RelatedLinks
          links={[
            { href: '/automated-candidate-screening', label: 'Automated candidate screening', desc: 'Screening plus voice interviews as one automated first round.' },
            { href: '/blog/ai-voice-interviews-for-high-volume-hiring', label: 'Voice interviews at volume', desc: 'Structured first rounds when applications spike.' },
            { href: '/try-free', label: 'Try free for 3 days', desc: 'See Onric screen resumes for one of your open roles.' },
          ]}
        />
      </Section>

      <FaqSection items={faqs} />
    </>
  )
}
