import type { Metadata } from 'next'
import Link from 'next/link'
import { CardGrid, FaqSection, RelatedLinks } from '@/components/content-pages'
import { BreadcrumbJsonLd, FaqJsonLd, SoftwareJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'AI Interview Software Pricing, Explained',
  description:
    'What does AI interview software cost? Compare per-interview, per-minute, per-seat and quote-only models, with HireOnto published pricing from $499/month.',
  path: '/ai-interview-software-pricing',
  keywords: ['AI interview software pricing', 'AI interviewer cost', 'AI hiring platform pricing', 'cost of AI interview software'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'AI interview software pricing', path: '/ai-interview-software-pricing' },
]

const models = [
  {
    title: 'Per interview',
    body: 'You buy a monthly interview allowance and pay overage beyond it. Easy to budget, but check what counts as an interview, whether unfinished sessions count, and what happens in a spike month.',
  },
  {
    title: 'Per minute',
    body: 'You buy interview minutes. Short, structured screens stretch further; long interviews consume the allowance faster. The right model depends on your real first-round length.',
  },
  {
    title: 'Per seat, role or employee',
    body: 'Common in ATS and HR suites, where AI screening or interviewing may be an add-on or consume credits. Compare the total platform cost, not only the AI line item.',
  },
  {
    title: 'Quote-only platform',
    body: 'Enterprise vendors often price by locations, volume, modules and integrations after a demo. That can suit large programmes, but you cannot verify affordability from a public page.',
  },
  {
    title: 'Annual contract',
    body: 'Some prices are monthly figures billed annually. Always separate the headline monthly number from the commitment, renewal terms and what a mid-year volume change costs.',
  },
  {
    title: 'Bundled vs add-on',
    body: 'Screening, proctoring, coding rounds, scheduling and analytics may be included, metered or sold separately. A cheaper interview price can cost more once the rest of the funnel is added.',
  },
]

const plans: [string, string, string][] = [
  ['Growth', '$499/month', '2 active jobs · 500 AI interview minutes · resume parse + shortlist · standard proctoring · email support'],
  ['Scale', '$1,499/month', 'Unlimited jobs · 3,000 AI interview minutes · multi-round pipelines · AI coding + integrity timeline · calendar & call campaigns · priority support'],
  ['Enterprise', 'Custom', 'Volume pricing · custom AI policies & rubrics · VPC / data residency options · SLA & security review · solutions engineering'],
]

const questions = [
  'What exactly is metered — interviews, minutes, seats, roles, locations or credits — and what counts as usage?',
  'Is the headline price billed monthly or annually, and what is the minimum commitment?',
  'What does overage cost, and does unused allowance roll over?',
  'Are resume screening, proctoring, coding rounds, scheduling and analytics included or separate?',
  'How many active jobs or roles can run at once on this plan?',
  'What happens to price and allowance when hiring volume spikes for one month?',
  'Which integrations are included on this tier, and which need a higher plan?',
  'Can recruiters override the AI, and is every decision audit-logged?',
]

const faqs = [
  {
    q: 'How much does AI interview software cost?',
    a: 'It depends on the metering model. Some vendors publish a monthly plan, some charge per interview or per minute, some bundle AI into an ATS subscription, and many enterprise platforms are quote-only. HireOnto publishes Growth at $499/month and Scale at $1,499/month, with Enterprise custom.',
  },
  {
    q: 'What does HireOnto Growth include for $499/month?',
    a: 'Growth includes 2 active jobs, 500 AI interview minutes, resume parse and shortlist, standard proctoring and email support.',
  },
  {
    q: 'What does HireOnto Scale include for $1,499/month?',
    a: 'Scale includes unlimited jobs, 3,000 AI interview minutes, multi-round pipelines, AI coding with integrity timeline, calendar and call campaigns, and priority support.',
  },
  {
    q: 'Is per-minute or per-interview pricing better?',
    a: 'Per-interview pricing gives a predictable count regardless of duration. Per-minute pricing rewards short, structured screens. Estimate your real interview length first: 500 minutes is roughly 100 illustrative five-minute interviews, 50 at ten minutes, or 33 at fifteen minutes.',
  },
  {
    q: 'Why do some AI hiring vendors not publish pricing?',
    a: 'Quote-only pricing lets vendors scope locations, volume, modules and integrations per customer, especially for enterprise programmes. The trade-off for buyers is that cost cannot be compared until after a sales conversation.',
  },
  {
    q: 'Does HireOnto replace recruiters?',
    a: 'No. Onric screens and shortlists, Tovia interviews and reports, and human recruiters retain final hiring decisions with override control.',
  },
]

export default function AiInterviewSoftwarePricingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <SoftwareJsonLd />
      <PageHero
        crumbs={crumbs}
        eyebrow="Pricing guide"
        title="AI interview software pricing, without the sales call"
        description="AI interview software is priced in at least four different ways — per interview, per minute, per seat or role inside a larger platform, and quote-only enterprise contracts. Headline prices are therefore hard to compare until you know what is metered and what is bundled. This guide explains each model, then puts HireOnto’s published pricing on the table: Growth $499/month, Scale $1,499/month, Enterprise custom."
      />

      <Section eyebrow="Cost models" title="The four ways AI interview software is priced">
        <CardGrid items={models} />
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          The practical consequence: two products can both advertise “$499/month” and buy very different things. One
          may include a fixed number of interviews billed annually; another may include interview minutes plus resume
          screening and proctoring. Our <Link href="/compare/ribbon-alternative" className="font-semibold text-ink underline">Ribbon comparison</Link>{' '}
          works through that exact example, while the{' '}
          <Link href="/compare/paradox-alternative" className="font-semibold text-ink underline">Paradox comparison</Link>{' '}
          and <Link href="/compare/hirevue-alternative" className="font-semibold text-ink underline">HireVue comparison</Link>{' '}
          cover the quote-only end of the market.
        </p>
      </Section>

      <Section eyebrow="HireOnto" title="HireOnto pricing, published">
        <div className="overflow-x-auto rounded-2xl border border-stripe-border bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-stripe-border">
                <th scope="col" className="p-4 font-semibold text-ink">Plan</th>
                <th scope="col" className="p-4 font-semibold text-ink">Price</th>
                <th scope="col" className="p-4 font-semibold text-ink">Included</th>
              </tr>
            </thead>
            <tbody>
              {plans.map(([name, price, included]) => (
                <tr key={name} className="border-b border-stripe-border/60 align-top last:border-0">
                  <th scope="row" className="p-4 font-semibold text-ink">{name}</th>
                  <td className="p-4 font-semibold text-ink">{price}</td>
                  <td className="p-4 leading-relaxed text-muted">{included}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          Prices as published on <Link href="/pricing" className="font-semibold text-ink underline">hireonto.com/pricing</Link>,
          December 2026. Confirm current plan details there before purchasing.
        </p>
      </Section>

      <Section eyebrow="Worked example" title="What 500 minutes actually buys">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          <p>
            HireOnto meters AI interview minutes, so the honest way to evaluate Growth is with your own interview
            length. As simple arithmetic: 500 minutes is roughly <strong className="text-ink">100 interviews at five
            minutes</strong>, <strong className="text-ink">50 at ten minutes</strong>, or{' '}
            <strong className="text-ink">33 at fifteen minutes</strong>. Scale’s 3,000 minutes is roughly 300
            illustrative ten-minute interviews. These are illustrations, not promises about how long your interviews
            should run — a good first round is as long as the role requires and no longer.
          </p>
          <p>
            Two design choices affect how far minutes go. First,{' '}
            <Link href="/product/resume-screening" className="font-semibold text-ink underline">resume screening happens before interviewing</Link>,
            so minutes can be reserved for shortlisted candidates rather than every applicant. Second, interviews are{' '}
            <Link href="/product/ai-interviews" className="font-semibold text-ink underline">structured voice rounds</Link>{' '}
            with adaptive follow-ups and an explainable report, which keeps the first round focused on evidence a
            recruiter can act on. If your process needs long interviews for every applicant, price that honestly
            against per-interview plans instead of forcing the maths. The full first-round flow is described on our{' '}
            <Link href="/automated-candidate-screening" className="font-semibold text-ink underline">
              automated candidate screening
            </Link>{' '}
            page.
          </p>
        </div>
      </Section>

      <Section eyebrow="Buyer checklist" title="Questions to ask every vendor">
        <ul className="grid gap-4 md:grid-cols-2">
          {questions.map((question) => (
            <li key={question} className="rounded-2xl border border-stripe-border bg-white p-5 text-sm leading-relaxed text-muted shadow-sm">
              {question}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl leading-relaxed text-muted">
          A vendor that publishes pricing should be able to answer most of these from its pricing page. For anything
          left over, <Link href="/demo" className="font-semibold text-ink underline">book a HireOnto demo</Link> and
          ask us the same questions — including the ones where another model may fit you better.
        </p>
      </Section>

      <Section eyebrow="Keep reading" title="Related guides">
        <RelatedLinks
          links={[
            { href: '/pricing', label: 'HireOnto pricing', desc: 'Growth, Scale and Enterprise plans in full.' },
            { href: '/blog/ai-voice-interviews-for-high-volume-hiring', label: 'Voice interviews at volume', desc: 'How structured AI screens handle application spikes.' },
            { href: '/blog/how-ai-interview-proctoring-works', label: 'How proctoring works', desc: 'Integrity signals, timelines and human review.' },
          ]}
        />
      </Section>

      <FaqSection items={faqs} />
    </>
  )
}
