import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { LinkButton, Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'HireVue Alternative with Published Pricing',
  description:
    'Looking for a HireVue alternative? HireOnto combines AI resume screening and 24/7 voice interviews with published pricing from $499/month. Recruiters keep final decisions.',
  path: '/compare/hirevue-alternative',
  keywords: ['HireVue alternative', 'HireVue alternative with published pricing', 'AI interview software pricing'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Compare', path: '/compare/hirevue-alternative' },
  { name: 'HireVue alternative', path: '/compare/hirevue-alternative' },
]

const reasons = [
  {
    title: 'You want a price before a sales call',
    body: 'Budget approval is easier when the number is on the website.',
  },
  {
    title: 'You need screening and interviewing together',
    body: 'Resume screening, voice interviews, coding rounds and proctoring in one workflow, instead of separate modules.',
  },
  {
    title: 'Your volume is real but not Fortune-100 scale',
    body: 'Staffing agencies, growing companies and mid-market teams still interview hundreds of candidates — they just cannot justify an enterprise procurement cycle to start.',
  },
]

const rows: [string, string, string][] = [
  ['Published pricing', 'Yes — Growth $499/mo, Scale $1,499/mo, Enterprise custom', 'No — quote-only via sales/demo'],
  ['AI resume screening', 'Yes — Onric scores candidate–role fit, shortlists, flags duplicates', 'Screening via its AI Interviewer / Match and Apply modules'],
  ['AI voice interviews', 'Yes — Tovia, 24/7, with follow-up questions', 'Yes — AI Interviewer'],
  ['Coding rounds', 'Yes, with proctoring/integrity monitoring', 'Coding assessments available'],
  ['Interview scheduling', 'Yes, with Google Meet & Microsoft Teams integration', 'Automation & scheduling module'],
  ['Evaluation reports', 'Explainable reports; recruiters make final decisions', 'Scores linked to interview evidence'],
  ['Built for', 'Staffing/RPO, high-volume, campus, tech and mid-market hiring', 'Large enterprise hiring programmes'],
]

const faqs = [
  {
    q: 'Is HireOnto a HireVue alternative for small teams?',
    a: 'Yes — published pricing from $499/month means small and mid-market teams can evaluate cost without a sales cycle.',
  },
  {
    q: 'Does HireOnto replace recruiters?',
    a: 'No. Onric and Tovia screen and interview; human recruiters retain final hiring decisions.',
  },
  {
    q: 'What does HireOnto include that I would otherwise buy separately?',
    a: 'Resume screening, AI voice interviews, coding rounds, proctoring, scheduling and analytics in one subscription.',
  },
  {
    q: 'How much does HireVue cost?',
    a: 'HireVue does not publish prices; cost is set through a custom quote after a demo/sales conversation.',
  },
]

export default function HireVueAlternativePage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={faqs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Compare"
        title="A HireVue alternative with pricing you can see upfront"
        description="HireVue is built for large enterprise hiring programmes and sells through a sales process — its pricing is quote-only, so you cannot compare cost until you talk to sales. HireOnto takes the opposite approach: AI resume screening and 24/7 AI voice interviews in one platform, with published pricing starting at $499/month, and your recruiters keeping every final hiring decision."
      >
        <LinkButton href="/pricing" variant="outline" className="px-5 py-3">
          See HireOnto pricing
        </LinkButton>
      </PageHero>

      <Section eyebrow="Why switch" title="Why teams look for a HireVue alternative">
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-2xl border border-white/10 p-6">
              <h3 className="text-lg font-semibold text-ink">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Side by side" title="HireOnto vs HireVue">
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="p-4 font-semibold text-ink" />
                <th scope="col" className="p-4 font-semibold text-ink">HireOnto</th>
                <th scope="col" className="p-4 font-semibold text-ink">HireVue</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, hireonto, hirevue]) => (
                <tr key={label} className="border-b border-white/5 align-top last:border-0">
                  <th scope="row" className="p-4 font-semibold text-ink">{label}</th>
                  <td className="p-4 text-muted">{hireonto}</td>
                  <td className="p-4 text-muted">{hirevue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          Comparison based on each vendor&apos;s public website, checked December 2026. Features and pricing change —
          confirm current details with each vendor. Last updated: December 2026.
        </p>
      </Section>

      <Section eyebrow="What you get" title="Screening and voice interviews in one platform">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-ink">Onric — AI hiring agent</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Parses resumes, scores candidate–role fit, shortlists the strongest matches, detects duplicate candidates
              and supports scheduling, so recruiters start from a ranked list instead of a pile of PDFs.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-ink">Tovia — AI voice interviewer</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Runs structured voice interviews 24/7, evaluates technical depth, communication and problem-solving, and
              produces explainable reports your panel can actually audit.
            </p>
          </div>
        </div>
        <p className="mt-6 text-muted">
          Plus AI coding rounds, proctoring and integrity monitoring, interview scheduling with Google Meet and
          Microsoft Teams, and hiring analytics — for tech, high-volume, campus and staffing-agency workflows.
        </p>
      </Section>

      <Section eyebrow="Pricing" title="Pricing, in the open">
        <ul className="space-y-2 text-muted">
          <li><strong className="text-ink">Growth — $499/month</strong></li>
          <li><strong className="text-ink">Scale — $1,499/month</strong></li>
          <li><strong className="text-ink">Enterprise — custom</strong></li>
        </ul>
        <p className="mt-4 text-muted">
          No quote process to find out whether you can afford to start.{' '}
          <Link href="/pricing" className="font-semibold text-ink underline">Full pricing</Link>
        </p>
      </Section>

      <Section eyebrow="Honest fit" title="When HireVue may still be the right choice">
        <p className="max-w-3xl leading-relaxed text-muted">
          If you are a very large enterprise that needs HireVue&apos;s assessment library, game-based assessments and
          established enterprise integrations, and you are comfortable with a quote-based procurement process, HireVue
          is a proven platform. HireOnto is the better fit when published pricing, combined screening + voice
          interviewing, and a faster start matter more.
        </p>
      </Section>

      <Section eyebrow="FAQ" title="Common questions">
        <dl className="space-y-6">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-2xl border border-white/10 p-6">
              <dt className="text-lg font-semibold text-ink">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/try-free">Try free for 3 days</LinkButton>
          <LinkButton href="/pricing" variant="outline">Compare plans</LinkButton>
        </div>
      </Section>
    </>
  )
}
