import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'AI Hiring Compliance: Human-in-the-Loop by Design',
  description:
    'How HireOnto approaches AI hiring compliance: candidate disclosure, explainable rubric scores, logged human overrides and human final decisions. No black-box rejections.',
  path: '/ai-hiring-compliance',
  keywords: [
    'AI hiring compliance',
    'AI recruitment compliance',
    'human in the loop hiring',
    'explainable AI hiring',
    'AI interview disclosure',
  ],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'AI hiring compliance', path: '/ai-hiring-compliance' },
]

const principles = [
  {
    title: 'Candidates know it is AI',
    body: 'Tovia, the AI voice interviewer, is presented as an AI interviewer — it never claims to be human. Disclosure is the floor of candidate trust and a legal requirement in several jurisdictions.',
  },
  {
    title: 'Every score explains itself',
    body: 'Resume fit scores and interview evaluations come with written reasoning against a rubric, not a bare number. A recruiter can read why a candidate ranked where they did, and challenge it.',
  },
  {
    title: 'Humans make final decisions',
    body: 'HireOnto screens, interviews and recommends. Recruiters retain overrides, manual rounds and every final hiring decision — the platform does not auto-reject candidates on its own.',
  },
  {
    title: 'Overrides are logged',
    body: 'When a recruiter overrides the AI ranking or evaluation, that decision is recorded. An audit trail of who decided what, and on what evidence, is what compliance reviews actually ask for.',
  },
  {
    title: 'Same rubric for every candidate',
    body: 'Structured questions and a consistent rubric mean candidates for the same role are assessed on the same criteria, instead of whichever questions a busy interviewer improvised.',
  },
  {
    title: 'Integrity signals, not verdicts',
    body: 'Proctoring surfaces focus changes and timeline events for recruiter review. A signal is evidence to look closer — it is not treated as proof of misconduct by itself.',
  },
]

const faqs = [
  {
    q: 'What does AI hiring compliance mean in practice?',
    a: 'It means using AI in screening and interviewing in a way you can explain and defend: candidates are told AI is involved, scores come with reasoning, a human can review and override the output, and decisions leave an audit trail. Rules vary by jurisdiction — for example, New York City requires bias audits and candidate notices for automated employment decision tools, Illinois regulates AI video interviews, and the EU AI Act treats employment AI as high-risk. Your legal team should confirm what applies to your hiring.',
  },
  {
    q: 'Does HireOnto claim compliance certifications?',
    a: 'No — and be wary of vendors who imply a tool alone makes you compliant. Compliance depends on how your organisation configures roles, reviews outputs and notifies candidates. What HireOnto provides is the design surface that makes compliant use possible: disclosure, explainable rubric reports, human overrides with logging, and human final decisions.',
  },
  {
    q: 'Can the AI reject a candidate without a human?',
    a: 'No. HireOnto scores, ranks and recommends; it does not auto-reject. Candidates below a shortlist threshold stay visible to your team, recruiters can override in either direction, and every override is logged.',
  },
  {
    q: 'Do candidates know they are talking to an AI?',
    a: 'Yes. Tovia is introduced as an AI voice interviewer and never claims to be human. Candidates take the interview knowing what it is, when it suits them, and their evaluation is reviewed by your recruiters before any decision.',
  },
  {
    q: 'How does explainability help with bias concerns?',
    a: 'A score with written reasoning can be inspected, compared across candidates and corrected; a black-box ranking cannot. Consistent rubrics also remove a common source of variance — different interviewers asking different questions. Explainability does not by itself prove fairness, which is why human review and periodic auditing of outcomes remain your team’s job.',
  },
]

export default function AiHiringCompliancePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="AI hiring compliance"
        title="AI hiring compliance starts with decisions you can explain"
        description="Regulators, candidates and hiring managers all ask the same question of AI hiring tools: can you show your work? HireOnto is built so the answer is yes — candidates are told the interviewer is AI, every fit score and evaluation carries written reasoning, recruiters can override the AI and every override is logged, and final hiring decisions stay with humans. This page explains the design choices, and is equally clear about what no vendor can promise on your behalf."
      />

      <Section eyebrow="Design principles" title="Six choices that make AI hiring defensible">
        <CardGrid items={principles} />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          These principles run through the whole platform: <Link href="/ai-resume-screening-software" className="font-semibold text-ink underline">AI resume screening</Link>{' '}
          scores fit with reasoning, <Link href="/product/ai-interviews" className="font-semibold text-ink underline">Tovia’s voice interviews</Link>{' '}
          produce <Link href="/product/evaluation" className="font-semibold text-ink underline">explainable evaluation reports</Link>, and{' '}
          <Link href="/product/proctoring" className="font-semibold text-ink underline">proctoring</Link> presents an integrity
          timeline for human review rather than an automatic fail. Platform-level controls are covered on the{' '}
          <Link href="/security" className="font-semibold text-ink underline">security page</Link>.
        </p>
      </Section>

      <Section eyebrow="The regulatory landscape" title="What rules are actually emerging">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            <strong className="text-ink">New York City</strong> — Local Law 144 requires employers using automated
            employment decision tools for NYC roles to run periodic bias audits, publish a summary, and notify
            candidates that such a tool will be used.
          </p>
          <p>
            <strong className="text-ink">Illinois</strong> — the Artificial Intelligence Video Interview Act requires
            notice and consent before AI analysis of video interviews, limits sharing of recordings, and requires
            deletion on request.
          </p>
          <p>
            <strong className="text-ink">European Union</strong> — the EU AI Act classifies AI used in recruitment and
            worker management as high-risk, with obligations around risk management, data quality, record-keeping,
            transparency and human oversight phasing in over the coming years.
          </p>
          <p>
            This is a plain-language summary, not legal advice, and obligations depend on where your candidates and
            roles are. The practical takeaway for buyers: whatever the jurisdiction, the recurring requirements are
            disclosure, documentation, human oversight and records. A tool that cannot produce those four things makes
            compliance harder, not easier. When you evaluate any vendor — including us — ask how a candidate is
            notified, how a score is explained, how a human overrides it, and what record remains afterwards. Our
            answers are on this page and in the <Link href="/faq" className="font-semibold text-ink underline">FAQ</Link>.
          </p>
        </div>
      </Section>

      <Section eyebrow="Honest limits" title="What HireOnto does not claim">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            HireOnto does not claim that using the platform makes your hiring legally compliant, and it does not
            publish bias-audit results or certifications it does not hold. Outcome auditing — checking whether your
            funnel treats groups fairly in practice — requires your applicant data and your judgement, ideally with
            independent review where the law requires it.
          </p>
          <p>
            What we commit to is narrower and verifiable: disclosure to candidates, reasoning behind every score, a
            human override on every recommendation, a log of those overrides, and pricing you can check without a
            sales call — Growth $499/month, Scale $1,499/month, Enterprise custom, on the{' '}
            <Link href="/pricing" className="font-semibold text-ink underline">pricing page</Link>. If a compliance
            review needs more detail on data handling, start with <Link href="/security" className="font-semibold text-ink underline">security</Link>{' '}
            or <Link href="/demo" className="font-semibold text-ink underline">book a demo</Link> and ask us directly.
          </p>
        </div>
      </Section>

      <Section eyebrow="Keep reading" title="Related guides">
        <RelatedLinks
          links={[
            { href: '/blog/how-ai-interview-proctoring-works', label: 'How AI interview proctoring works', desc: 'What integrity signals do and do not prove.' },
            { href: '/automated-candidate-screening', label: 'Automated candidate screening', desc: 'Automation with a human decision at the end.' },
            { href: '/compare/hirevue-alternative', label: 'HireVue alternative', desc: 'Published pricing and human-in-the-loop design, compared.' },
          ]}
        />
      </Section>

      <FaqSection items={faqs} />
    </>
  )
}
