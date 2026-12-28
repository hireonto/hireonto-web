import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd, SoftwareJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Automated Candidate Screening: Resumes + AI Voice Interviews',
  description:
    'Automate the first round of hiring: AI resume screening, 24/7 voice interviews, proctoring and explainable reports in one pipeline. Recruiters keep final decisions. From $499/month.',
  path: '/automated-candidate-screening',
  keywords: ['automated candidate screening', 'candidate screening software', 'AI candidate screening', 'automated hiring screening'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Automated candidate screening', path: '/automated-candidate-screening' },
]

const pipeline = [
  {
    title: 'Screen every application',
    body: 'Onric parses each resume, scores candidate–role fit 0–100 with written reasoning, flags duplicates and auto-shortlists above your per-role threshold.',
  },
  {
    title: 'Interview the shortlist 24/7',
    body: 'Tovia runs structured voice interviews in a self-paced window — adaptive follow-ups, chat fallback, and candidates always know they are speaking with AI.',
  },
  {
    title: 'Decide from evidence',
    body: 'Every candidate arrives with a rubric report: strengths, concerns, integrity timeline. Recruiters select, hold or reject — overrides are logged, humans decide.',
  },
]

const guardrails = [
  {
    title: 'Humans keep final decisions',
    body: 'Automation handles the repetitive first round. Final select, hold and reject decisions stay with your recruiters, with manual rounds available in any pipeline.',
  },
  {
    title: 'Explainable, not a black box',
    body: 'Fit scores and interview evaluations come with written reasoning. If a hiring manager asks “why this candidate?”, the report answers — not a mystery ranking.',
  },
  {
    title: 'Integrity signals, human review',
    body: 'Proctoring records face presence, tab switches and mic events on a timeline for recruiter review. Signals inform judgement; they do not auto-reject anyone.',
  },
]

const faqs = [
  {
    q: 'What is automated candidate screening?',
    a: 'It is using software to handle the repetitive first stage of hiring: parsing and scoring resumes, shortlisting matches, and running structured first-round interviews. HireOnto combines all three — Onric screens resumes, Tovia interviews by voice 24/7, and recruiters review explainable reports instead of running every first screen themselves.',
  },
  {
    q: 'Which roles does automated screening fit best?',
    a: 'Roles with application volume or repeatable first rounds: staffing and RPO requisitions, high-volume and campus hiring, tech roles with coding rounds, and mid-market teams where recruiters cover many jobs at once. Pipelines can also mix automated and human-only rounds per role.',
  },
  {
    q: 'Do candidates know they are talking to AI?',
    a: 'Yes. Candidates are told they are speaking with an AI interviewer, complete a camera and mic check first, and interview in a self-paced window through a private link. If voice is unavailable, a chat fallback keeps the same structured evaluation.',
  },
  {
    q: 'How much does automated screening with HireOnto cost?',
    a: 'Growth is $499/month with 2 active jobs, resume screening, 500 AI interview minutes and standard proctoring. Scale is $1,499/month with unlimited jobs, 3,000 minutes, multi-round pipelines and AI coding rounds. Enterprise is custom. Pricing is published on hireonto.com/pricing.',
  },
  {
    q: 'Can recruiters override the automation?',
    a: 'Yes, at every stage. Recruiters can shortlist below the threshold, remove a high-ranked candidate, add manual rounds, and make every final decision. Overrides are logged in the audit trail.',
  },
]

export default function AutomatedCandidateScreeningPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <SoftwareJsonLd />
      <PageHero
        crumbs={crumbs}
        eyebrow="Automated screening"
        title="Automated candidate screening, from application to evidence"
        description="The first round of hiring is where good candidates wait and recruiters drown. HireOnto automates that round end to end: every resume screened and scored with reasoning, every shortlisted candidate interviewed by voice 24/7, every result delivered as an explainable report with integrity context. Your team stops running first screens and starts judging finalists. Published pricing from $499/month."
      />

      <Section eyebrow="The pipeline" title="One automated first round, three stages">
        <CardGrid items={pipeline} />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          Start with <Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">AI resume screening software</Link>{' '}
          for the scoring layer, then see how{' '}
          <Link href="/blog/ai-voice-interviews-for-high-volume-hiring" className="font-semibold text-ink underline">
            AI voice interviews handle high-volume hiring
          </Link>{' '}
          and <Link href="/blog/how-ai-interview-proctoring-works" className="font-semibold text-ink underline">how proctoring works</Link>{' '}
          without turning integrity signals into automatic rejection. The full six-step flow is on{' '}
          <Link href="/how-it-works" className="font-semibold text-ink underline">how it works</Link>.
        </p>
      </Section>

      <Section eyebrow="Guardrails" title="Automation with the brakes in the right places">
        <CardGrid items={guardrails} />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          Those guardrails are the core of our approach to{' '}
          <Link href="/ai-hiring-compliance" className="font-semibold text-ink underline">AI hiring compliance</Link>:
          candidate disclosure, explainable scores, logged overrides and human final decisions. Scheduling human
          rounds is part of the same pipeline: HireOnto integrates with Google Calendar, Google Meet
          and Microsoft Teams, and can phone shortlisted candidates to book human rounds. Explore the{' '}
          <Link href="/features" className="font-semibold text-ink underline">platform overview</Link> or the{' '}
          <Link href="/agents" className="font-semibold text-ink underline">Onric and Tovia agents</Link> in detail.
        </p>
      </Section>

      <Section eyebrow="Pricing" title="Published pricing, no quote required">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            <strong className="text-ink">Growth — $499/month:</strong> 2 active jobs, screening and shortlisting, 500
            AI interview minutes, standard proctoring, email support.{' '}
            <strong className="text-ink">Scale — $1,499/month:</strong> unlimited jobs, 3,000 minutes, multi-round
            pipelines, AI coding with integrity timeline, calendar and call campaigns, priority support.{' '}
            <strong className="text-ink">Enterprise — custom.</strong>
          </p>
          <p>
            Running screening across client requisitions? See{' '}
            <Link href="/solutions/rpo" className="font-semibold text-ink underline">HireOnto for RPO providers</Link>{' '}
            and <Link href="/solutions/staffing-agencies" className="font-semibold text-ink underline">staffing agencies</Link>.
            Comparing vendors? Read the{' '}
            <Link href="/ai-interview-software-pricing" className="font-semibold text-ink underline">pricing guide</Link>{' '}
            and our comparisons with{' '}
            <Link href="/compare/hirevue-alternative" className="font-semibold text-ink underline">HireVue</Link>,{' '}
            <Link href="/compare/paradox-alternative" className="font-semibold text-ink underline">Paradox</Link> and{' '}
            <Link href="/compare/ribbon-alternative" className="font-semibold text-ink underline">Ribbon</Link>.
          </p>
        </div>
      </Section>

      <Section eyebrow="Keep reading" title="Related guides">
        <RelatedLinks
          links={[
            { href: '/ai-resume-screening-software', label: 'AI resume screening software', desc: 'Fit scores with reasoning, duplicates flagged, threshold shortlists.' },
            { href: '/solutions/staffing-agencies', label: 'For staffing agencies', desc: 'Send clients pre-interviewed candidates with reports.' },
            { href: '/pricing', label: 'HireOnto pricing', desc: 'Growth, Scale and Enterprise plans in full.' },
          ]}
        />
      </Section>

      <FaqSection items={faqs} />
    </>
  )
}
