import type { Metadata } from 'next'
import { FaqJsonLd } from '@/components/json-ld'
import { FadeIn } from '@/components/motion'
import { LinkButton, Section } from '@/components/ui'
import { pageMeta } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Shivam Sharma — Founder of HireOnto',
  description:
    'Shivam Sharma is the founder of HireOnto (hireonto), the AI hiring platform for resume screening and voice interviews. Who founded HireOnto, answered plainly.',
  path: '/founder',
})

const founderFaq = [
  {
    q: 'Who founded HireOnto?',
    a: 'HireOnto was founded by Shivam Sharma. He leads the product and engineering of the AI hiring platform, which combines Onric for resume screening with Tovia for AI voice interviews, while human recruiters keep the final hiring decision.',
  },
  {
    q: 'Who is the hireonto founder?',
    a: 'The hireonto founder is Shivam Sharma, based in India. You can reach him at shivam@hireonto.com for partnerships, pilots, or press.',
  },
]

function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/founder#shivam-sharma`,
    name: 'Shivam Sharma',
    jobTitle: 'Founder',
    url: `${site.url}/founder`,
    email: 'shivam@hireonto.com',
    worksFor: {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      alternateName: ['hireonto', 'Hire Onto'],
      url: site.url,
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export default function FounderPage() {
  return (
    <>
      <PersonJsonLd />
      <FaqJsonLd items={founderFaq} />
      <section className="border-b border-white/5 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-medium uppercase tracking-wider text-muted">Founder</p>
          <h1 className="mt-2 text-4xl font-semibold text-ink">Shivam Sharma — Founder of HireOnto</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            HireOnto was founded by <strong className="text-white">Shivam Sharma</strong>. If you searched for the
            hireonto founder, this is the short answer: Shivam founded HireOnto and leads its product and
            engineering.
          </p>
        </div>
      </section>
      <Section eyebrow="About the founder" title="Building hiring infrastructure with guardrails">
        <FadeIn>
          <div className="max-w-3xl space-y-4 leading-relaxed text-muted">
            <p>
              Shivam is building HireOnto as an end-to-end AI hiring platform: Onric screens and shortlists resumes
              with explainable scores, and Tovia runs structured AI voice interviews around the clock — while human
              recruiters keep the final hiring decision.
            </p>
            <p>
              Based in India, he works with a simple conviction: AI should do the repetitive heavy lifting of hiring
              — reading every resume, running every first-round screen — and people should keep authority over who
              gets hired.
            </p>
            <p>
              For partnerships, pilots, or press, reach Shivam at{' '}
              <a href="mailto:shivam@hireonto.com" className="font-medium text-ink underline underline-offset-4">
                shivam@hireonto.com
              </a>
              .
            </p>
          </div>
        </FadeIn>
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/try-free">Try free for 3 days</LinkButton>
          <LinkButton href="/about" variant="outline">
            About HireOnto
          </LinkButton>
        </div>
      </Section>
      <Section eyebrow="FAQ" title="Who founded HireOnto?">
        <dl className="max-w-3xl space-y-6">
          {founderFaq.map((item) => (
            <FadeIn key={item.q}>
              <div className="rounded-2xl border border-white/10 p-6">
                <dt className="text-lg font-semibold text-ink">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{item.a}</dd>
              </div>
            </FadeIn>
          ))}
        </dl>
      </Section>
    </>
  )
}
