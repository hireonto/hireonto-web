import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FaqSection, RelatedLinks } from '@/components/content-pages'
import { ArticleJsonLd, BreadcrumbJsonLd, FaqJsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/ui'
import { blogPosts, getBlogPost, type RichParagraph } from '@/lib/blog'
import { pageMeta } from '@/lib/seo'

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return pageMeta({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: 'article',
    publishedTime: post.datePublished,
    authors: ['Shivam Sharma'],
  })
}

function Paragraph({ segments }: { segments: RichParagraph }) {
  return (
    <p>
      {segments.map((segment, i) =>
        typeof segment === 'string' ? (
          <span key={i}>{segment}</span>
        ) : (
          <Link key={i} href={segment.href} className="font-semibold text-ink underline">
            {segment.text}
          </Link>
        ),
      )}
    </p>
  )
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const crumbs = [
    { name: 'Home', path: '' },
    { name: 'Blog', path: '/blog' },
    { name: post.metaTitle, path: `/blog/${post.slug}` },
  ]

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={post.faqs} />
      <ArticleJsonLd title={post.title} description={post.description} path={`/blog/${post.slug}`} datePublished={post.datePublished} />
      <PageHero crumbs={crumbs} eyebrow={post.category} title={post.title} description={post.description}>
        <p className="mt-6 text-sm text-muted">
          By <span className="font-semibold text-ink">Shivam Sharma</span>, Founder of HireOnto · {post.dateLabel} · {post.readingTime}
        </p>
      </PageHero>

      <article>
        <Section eyebrow="Guide" title="Overview">
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
            {post.intro.map((paragraph, i) => (
              <Paragraph key={i} segments={paragraph} />
            ))}
          </div>
        </Section>

        {post.sections.map((section) => (
          <Section key={section.heading} title={section.heading}>
            <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
              {section.paragraphs.map((paragraph, i) => (
                <Paragraph key={i} segments={paragraph} />
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-6">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </Section>
        ))}
      </article>

      <Section eyebrow="Keep reading" title="Related pages">
        <RelatedLinks links={post.related} />
      </Section>

      <FaqSection items={post.faqs} />
    </>
  )
}
