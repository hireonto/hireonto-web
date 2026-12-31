import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { blogPosts } from '@/lib/blog'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'AI Hiring Blog: Screening, Voice Interviews & Proctoring',
  description:
    'Practical guides on AI interview questions and structured interviews, AI resume screening for staffing agencies, AI voice interviews for high-volume hiring, and how AI interview proctoring works.',
  path: '/blog',
  keywords: ['AI hiring blog', 'AI interview questions', 'AI resume screening guide', 'AI voice interview guide', 'AI interview proctoring'],
})

const crumbs = [
  { name: 'Home', path: '' },
  { name: 'Blog', path: '/blog' },
]

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Blog"
        title="Guides for teams hiring with AI"
        description="Practical, evidence-first writing on AI resume screening, voice interviews and interview integrity — including where the technology should stop and human judgement should take over."
      />
      <Section eyebrow="Latest" title="Recent articles">
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-2xl border border-stripe-border bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6d28d9]">{post.category}</p>
              <h2 className="mt-3 text-xl font-semibold leading-snug text-ink">
                <Link href={`/blog/${post.slug}`} className="hover:underline">{post.title}</Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{post.description}</p>
              <p className="mt-5 text-xs text-muted">
                By Shivam Sharma, Founder · {post.dateLabel} · {post.readingTime}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-3xl leading-relaxed text-muted">
          Looking for numbers instead? Start with the{' '}
          <Link href="/ai-interview-software-pricing" className="font-semibold text-ink underline">
            AI interview software pricing guide
          </Link>{' '}
          or compare HireOnto with{' '}
          <Link href="/compare/hirevue-alternative" className="font-semibold text-ink underline">HireVue</Link>,{' '}
          <Link href="/compare/paradox-alternative" className="font-semibold text-ink underline">Paradox</Link>,{' '}
          <Link href="/compare/ribbon-alternative" className="font-semibold text-ink underline">Ribbon</Link>,{' '}
          <Link href="/compare/workable-alternative" className="font-semibold text-ink underline">Workable</Link>,{' '}
          <Link href="/compare/greenhouse-alternative" className="font-semibold text-ink underline">Greenhouse</Link> and{' '}
          <Link href="/compare/ashby-alternative" className="font-semibold text-ink underline">Ashby</Link> and{' '}
          <Link href="/compare/lever-alternative" className="font-semibold text-ink underline">Lever</Link> — or start with the{' '}
          <Link href="/ai-interview-software" className="font-semibold text-ink underline">AI interview software guide</Link>.
        </p>
      </Section>
    </>
  )
}
