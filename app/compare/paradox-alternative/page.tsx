import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, CompareTable, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Paradox Alternative with Published Pricing',
  description:
    'Comparing Paradox (Olivia) with HireOnto? HireOnto combines AI resume screening, 24/7 voice interviews and proctoring with published pricing from $499/month.',
  path: '/compare/paradox-alternative',
  keywords: ['Paradox alternative', 'Paradox Olivia alternative', 'conversational AI recruiting alternative', 'high-volume hiring software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/paradox-alternative' },
  { name: 'Paradox alternative', path: '/compare/paradox-alternative' },
]

const reasons = [
  {
    title: 'You need evaluation depth, not just conversation',
    body: 'Paradox leads with conversational screening and scheduling. HireOnto adds resume fit scoring, a structured voice interview, coding rounds on Scale, and integrity monitoring.',
  },
  {
    title: 'You want the price before the demo',
    body: 'Paradox does not publish list pricing, so budgeting starts with a sales conversation. HireOnto publishes Growth at $499/month and Scale at $1,499/month.',
  },
  {
    title: 'Your roles need more than knockout questions',
    body: 'Technical, campus, staffing-agency and mid-market roles often need evidence about depth, communication and problem-solving — not only availability and eligibility checks.',
  },
]

const rows: [string, string, string][] = [
  ['Published pricing', 'Yes — Growth $499/mo (2 active jobs, 500 AI interview minutes); Scale $1,499/mo (unlimited jobs, 3,000 minutes); Enterprise custom', 'No public list price found — custom quote through sales/demo'],
  ['Core model', 'Onric screens resumes and shortlists; Tovia runs structured AI voice interviews 24/7', 'Olivia, a conversational AI assistant, handles screening and scheduling through text/chat-style conversations'],
  ['Resume screening', 'Yes — parsing, candidate–role fit scoring, shortlisting and duplicate detection', 'Conversational applicant screening is central to the product; resume handling depends on the modules and systems in your setup'],
  ['Voice interviews', 'Yes — live voice interviews with adaptive follow-ups and explainable reports; chat fallback if voice is unavailable', 'Positioned primarily around conversational messaging rather than a structured voice-interview round'],
  ['Coding and proctoring', 'Standard proctoring on Growth; AI coding rounds and integrity timeline on Scale', 'Not the headline of Paradox’s public positioning — confirm current modules with Paradox'],
  ['Scheduling, offers and onboarding', 'Interview scheduling with Google Meet and Microsoft Teams integration', 'Scheduling/rescheduling, offers and onboarding paperwork are core Olivia workflows'],
  ['Best-known fit', 'Staffing/RPO, tech, campus, high-volume and mid-market teams that want screening plus interview evidence', 'High-volume and frontline hiring, including multi-location teams; Paradox says Olivia works for more than 500 companies'],
  ['Final decisions', 'Human recruiters retain final hiring decisions', 'Human hiring teams remain responsible for hiring decisions'],
]

const faqs = [
  {
    q: 'Is HireOnto a direct replacement for Paradox Olivia?',
    a: 'Not in every case. If your main need is conversational text/chat screening, scheduling, offers and onboarding paperwork at frontline scale, Paradox is purpose-built for that. HireOnto is the closer fit when you want resume screening plus structured voice interviews, proctoring and published pricing in one platform.',
  },
  {
    q: 'How much does Paradox cost?',
    a: 'Paradox does not publish list pricing on its public site as checked in December 2026. Pricing is quoted after a sales or demo conversation, so you cannot verify the cost from a public rate card.',
  },
  {
    q: 'How much does HireOnto cost?',
    a: 'Growth is $499/month for 2 active jobs and 500 AI interview minutes. Scale is $1,499/month for unlimited jobs and 3,000 AI interview minutes. Enterprise is custom.',
  },
  {
    q: 'Does HireOnto handle high-volume hiring?',
    a: 'Yes. Onric screens and shortlists applicants, and Tovia interviews candidates 24/7 in a self-paced window, so recruiters review ranked candidates and explainable reports instead of running every first screen themselves.',
  },
  {
    q: 'Does the AI make the final hiring decision?',
    a: 'No. HireOnto screens, interviews and produces evidence and recommendations. Human recruiters retain final hiring decisions and can override the AI.',
  },
]

export default function ParadoxAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Compare"
        title="A Paradox alternative when you need interviews, not only conversations"
        description="Paradox’s Olivia is a conversational AI recruiting assistant built for high-volume hiring: screening applicants, scheduling and rescheduling interviews, and helping with offers and onboarding paperwork through chat-style conversations. HireOnto takes a different route — Onric screens and shortlists resumes, Tovia runs structured 24/7 AI voice interviews with proctoring and explainable reports, and pricing is published from $499/month. Your recruiters keep every final decision."
      />

      <Section eyebrow="Why compare" title="Why teams look for a Paradox alternative">
        <CardGrid items={reasons} />
      </Section>

      <Section eyebrow="Side by side" title="HireOnto vs Paradox (Olivia)">
        <CompareTable
          competitor="Paradox"
          rows={rows}
          note="Comparison based on each vendor’s public website, checked December 2026. Paradox describes Olivia as its conversational assistant for screening, scheduling, offers and onboarding, and says she works for more than 500 companies; no public list price was found. Features, modules and pricing change — confirm current details with each vendor. Last updated: December 2026."
        />
      </Section>

      <Section eyebrow="The difference" title="Conversation flow vs interview evidence">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            A conversational assistant is excellent at removing friction: an applicant answers screening questions,
            picks an interview slot and completes paperwork without logging into another portal. For frontline roles
            where speed and completion matter most, that flow is the product.
          </p>
          <p>
            HireOnto is built for the next question — <em>how well can this candidate actually do the job?</em>{' '}
            <Link href="/product/resume-screening" className="font-semibold text-ink underline">Onric scores resume fit</Link>{' '}
            and shortlists against your threshold, then{' '}
            <Link href="/product/ai-interviews" className="font-semibold text-ink underline">Tovia interviews by voice</Link>,
            follows up on the answers given, and produces a rubric report covering areas such as technical depth,
            communication and problem-solving. Integrity signals from{' '}
            <Link href="/product/proctoring" className="font-semibold text-ink underline">proctoring</Link> sit alongside
            the evaluation, so a reviewer sees both the evidence and its context.
          </p>
          <p>
            That distinction matters most for technical roles, campus hiring, staffing-agency submissions and any
            process where a hiring manager will ask, “Why this candidate?” A shortlist with written reasoning and an
            interview report is easier to defend than a completed chat flow alone. See how this works for{' '}
            <Link href="/solutions/high-volume-hiring" className="font-semibold text-ink underline">high-volume hiring</Link>{' '}
            and <Link href="/solutions/staffing-agencies" className="font-semibold text-ink underline">staffing agencies</Link>.
          </p>
        </div>
      </Section>

      <Section eyebrow="Pricing" title="Published pricing vs a custom quote">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            <strong className="text-ink">Growth — $499/month:</strong> 2 active jobs, 500 AI interview minutes, resume
            parse and shortlist, standard proctoring and email support.
          </p>
          <p>
            <strong className="text-ink">Scale — $1,499/month:</strong> unlimited jobs, 3,000 AI interview minutes,
            multi-round pipelines, AI coding with integrity timeline, calendar and call campaigns, and priority support.
          </p>
          <p>
            <strong className="text-ink">Enterprise — custom</strong> for volume pricing and custom policies. Paradox, by
            contrast, routes buyers to a demo and a custom quote. Neither model is automatically wrong — but only one
            lets you check affordability before the first sales call. Read the{' '}
            <Link href="/ai-interview-software-pricing" className="font-semibold text-ink underline">AI interview software pricing guide</Link>{' '}
            or go straight to <Link href="/pricing" className="font-semibold text-ink underline">HireOnto pricing</Link>.
          </p>
        </div>
      </Section>

      <Section eyebrow="Honest fit" title="When Paradox may still be the right choice">
        <p className="max-w-3xl leading-relaxed text-muted">
          If you hire frontline staff across many locations and your bottleneck is applicant conversion, conversational
          screening, self-scheduling, offers and onboarding paperwork, Paradox is a proven, purpose-built platform with
          a large installed base. HireOnto is the better fit when published pricing, resume screening, structured voice
          interviews, coding rounds and proctoring in one subscription matter more than a conversational front door.
        </p>
      </Section>

      <Section eyebrow="Keep comparing" title="Related comparisons and guides">
        <RelatedLinks
          links={[
            { href: '/compare/hirevue-alternative', label: 'HireVue alternative', desc: 'Enterprise interview platform vs published pricing.' },
            { href: '/compare/ribbon-alternative', label: 'Ribbon alternative', desc: 'Minutes vs interviews at the same $499 entry price.' },
            { href: '/blog/ai-voice-interviews-for-high-volume-hiring', label: 'AI voice interviews at volume', desc: 'How structured voice screening works when applications spike.' },
          ]}
        />
      </Section>

      <FaqSection items={faqs} />
    </>
  )
}
