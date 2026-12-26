import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, CompareTable, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Ribbon Alternative: Minutes vs Interviews Compared',
  description:
    'Ribbon and HireOnto both start at $499/month. Compare 100 interviews billed annually with 500 AI interview minutes, resume screening and proctoring included.',
  path: '/compare/ribbon-alternative',
  keywords: ['Ribbon alternative', 'Ribbon AI alternative', 'AI voice interview pricing', 'AI interview software pricing'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/ribbon-alternative' },
  { name: 'Ribbon alternative', path: '/compare/ribbon-alternative' },
]

const reasons = [
  {
    title: 'You want screening before the interview',
    body: 'HireOnto Growth includes resume parsing, fit scoring and shortlisting, so interview minutes go to candidates who already match the role.',
  },
  {
    title: 'You want proctoring in the entry plan',
    body: 'Standard proctoring is included in HireOnto Growth, with AI coding rounds and the integrity timeline on Scale.',
  },
  {
    title: 'Your interviews are short and structured',
    body: 'If a first-round screen runs about five minutes, 500 minutes covers roughly 100 interviews. Longer interviews mean fewer — the maths below is deliberately honest about that.',
  },
]

const rows: [string, string, string][] = [
  ['Entry price', 'Growth $499/month', 'Growth $499/month billed annually'],
  ['What the entry plan buys', '2 active jobs and 500 AI interview minutes', '2 seats, 2 active roles and 100 interviews/month'],
  ['Overage', 'Move to Scale for 3,000 minutes, or Enterprise for volume pricing', '$4.00 per extra interview on Growth ($3.00 and $2.50 on higher tiers)'],
  ['Resume screening', 'Included — Onric parses, scores fit, shortlists and flags duplicates', 'AI sourcing, talent rediscovery and outreach are listed; resume screening is not the headline of the pricing page'],
  ['Interview format', 'AI voice interviews 24/7 with adaptive follow-ups; chat fallback if voice is unavailable', 'Video + voice interviews, 10+ languages on the pricing page'],
  ['Proctoring and coding', 'Standard proctoring on Growth; AI coding + integrity timeline on Scale ($1,499/month)', 'Confirm current integrity features and plan availability with Ribbon'],
  ['Higher tiers', 'Scale $1,499/month: unlimited jobs, 3,000 minutes, multi-round pipelines, calendar and call campaigns', '400 interviews/month and 1,000 interviews/month tiers, then custom Enterprise with unlimited interviews'],
  ['Final decisions', 'Human recruiters retain final hiring decisions', 'Human hiring teams remain responsible for hiring decisions'],
]

const faqs = [
  {
    q: 'Both start at $499 — what is the actual difference?',
    a: 'Ribbon Growth is $499/month billed annually for 100 interviews, 2 seats and 2 active roles, with $4.00 per extra interview. HireOnto Growth is $499/month for 2 active jobs and 500 AI interview minutes, with resume screening and standard proctoring included. One meters interviews; the other meters minutes and bundles screening.',
  },
  {
    q: 'How many interviews is 500 minutes?',
    a: 'It depends on interview length. At an illustrative five minutes per interview, 500 minutes is about 100 interviews. At ten minutes it is about 50, and at fifteen minutes about 33. If your screens are consistently long, a per-interview allowance may suit you better; if they are short and structured, minutes can go further.',
  },
  {
    q: 'Does HireOnto include resume screening and proctoring?',
    a: 'Yes. Growth includes resume parse and shortlist plus standard proctoring. AI coding rounds and the integrity timeline are on Scale at $1,499/month, which also raises the allowance to 3,000 AI interview minutes and unlimited jobs.',
  },
  {
    q: 'When is Ribbon the better choice?',
    a: 'Ribbon is a strong fit if you need a predictable count of 100, 400 or 1,000 interviews a month regardless of duration, want video as well as voice, need the languages listed on its pricing page, or value its sourcing and outreach features.',
  },
  {
    q: 'Does the AI make the final hiring decision?',
    a: 'No. HireOnto screens, interviews and produces explainable reports. Human recruiters retain final hiring decisions and can override the AI.',
  },
]

export default function RibbonAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Compare"
        title="A Ribbon alternative at the same $499 starting price"
        description="Ribbon and HireOnto are the rare AI interview platforms that both publish an entry price — and both start at $499/month. The difference is what that money meters. Ribbon Growth, billed annually, includes 100 interviews a month. HireOnto Growth includes 500 AI interview minutes, resume screening and standard proctoring. Which is better depends on how long your interviews run and what else you would otherwise buy separately."
      />

      <Section eyebrow="Why compare" title="Why teams look for a Ribbon alternative">
        <CardGrid items={reasons} />
      </Section>

      <Section eyebrow="Side by side" title="HireOnto vs Ribbon">
        <CompareTable
          competitor="Ribbon"
          rows={rows}
          note="Ribbon figures are from Ribbon’s public pricing page, checked December 2026: Growth $499/month billed annually for 100 interviews/month, 2 seats and 2 active roles, with $4.00 per extra interview; higher tiers include 400 and 1,000 interviews/month at $3.00 and $2.50 overage; Enterprise is custom with unlimited interviews. HireOnto figures are from hireonto.com/pricing. Features and pricing change — confirm current details with each vendor. Last updated: December 2026."
        />
      </Section>

      <Section eyebrow="The maths" title="Minutes vs interviews, honestly">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            Per-interview pricing is easy to budget: 100 interviews is 100 interviews, however long each one runs.
            Per-minute pricing rewards short, structured screens and penalises long ones. Using HireOnto Growth’s 500
            minutes as simple arithmetic — not a claim about your process — the allowance works out to roughly:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong className="text-ink">~100 interviews</strong> at an illustrative 5 minutes each</li>
            <li><strong className="text-ink">~50 interviews</strong> at an illustrative 10 minutes each</li>
            <li><strong className="text-ink">~33 interviews</strong> at an illustrative 15 minutes each</li>
          </ul>
          <p>
            So the honest comparison is not “500 beats 100.” It is: <em>how long is your first round, and do you need
            screening and proctoring bundled?</em> Because{' '}
            <Link href="/product/resume-screening" className="font-semibold text-ink underline">Onric screens resumes first</Link>,
            HireOnto teams can reserve voice minutes for shortlisted candidates instead of interviewing every applicant.
            If you would rather interview everyone for a fixed count, Ribbon’s model may fit better. Our{' '}
            <Link href="/ai-interview-software-pricing" className="font-semibold text-ink underline">pricing guide</Link>{' '}
            explains each metering model in the market.
          </p>
          <p>
            Scale changes the picture for heavier use: $1,499/month buys unlimited jobs and 3,000 minutes — roughly 300
            illustrative ten-minute interviews — plus multi-round pipelines,{' '}
            <Link href="/product/ai-interviews" className="font-semibold text-ink underline">AI voice interviews</Link>,
            coding rounds and the <Link href="/product/proctoring" className="font-semibold text-ink underline">integrity timeline</Link>.
            Compare that against the interview count and overage you would actually consume, not the headline price.
          </p>
        </div>
      </Section>

      <Section eyebrow="What is bundled" title="Screening, interviewing and integrity in one subscription">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            Ribbon’s pricing page lists video and voice interviewing in 10+ languages, AI sourcing, talent rediscovery
            and outreach. HireOnto’s bundle starts earlier in the funnel: resume parsing and fit scoring, shortlisting,
            duplicate detection, 24/7 voice interviews with adaptive follow-ups, standard proctoring, scheduling with
            Google Meet and Microsoft Teams, and explainable evaluation reports.
          </p>
          <p>
            For <Link href="/solutions/staffing-agencies" className="font-semibold text-ink underline">staffing agencies</Link>{' '}
            and <Link href="/solutions/high-volume-hiring" className="font-semibold text-ink underline">high-volume teams</Link>,
            that bundle means one workflow from application to evidence-backed shortlist. For a team that only needs the
            interview itself, in many languages and on video, Ribbon’s narrower focus may be exactly right.
          </p>
        </div>
      </Section>

      <Section eyebrow="Honest fit" title="When Ribbon may still be the right choice">
        <p className="max-w-3xl leading-relaxed text-muted">
          Choose Ribbon if a fixed monthly interview count matters more than bundled screening, if your interviews run
          long, if video interviewing and the languages on its pricing page are requirements, or if its sourcing and
          outreach features replace tools you already pay for. Choose HireOnto if short structured screens, resume
          screening, proctoring, coding rounds and explainable reports in one published-price subscription matter more.
          Either way, compare <Link href="/pricing" className="font-semibold text-ink underline">HireOnto pricing</Link>{' '}
          against your real interview length and volume before deciding.
        </p>
      </Section>

      <Section eyebrow="Keep comparing" title="Related comparisons and guides">
        <RelatedLinks
          links={[
            { href: '/compare/paradox-alternative', label: 'Paradox alternative', desc: 'Conversational screening vs structured voice interviews.' },
            { href: '/compare/hirevue-alternative', label: 'HireVue alternative', desc: 'Enterprise interview platform vs published pricing.' },
            { href: '/ai-interview-software-pricing', label: 'AI interview software pricing', desc: 'Per interview, per minute, per seat or quote-only — explained.' },
          ]}
        />
      </Section>

      <FaqSection items={faqs} />
    </>
  )
}
