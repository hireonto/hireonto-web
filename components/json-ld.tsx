import { site } from '@/lib/site'

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/logo.svg`,
    description: site.description,
    founder: { '@type': 'Person', name: 'Shivam Sharma' },
    email: 'shivam@hireonto.com',
    sameAs: [],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function SoftwareJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: site.url,
    offers: [
      {
        '@type': 'Offer',
        name: 'Growth',
        price: '499',
        priceCurrency: 'USD',
        description: '2 active jobs, 500 AI interview minutes, resume parse + shortlist, standard proctoring, email support. Per month.',
      },
      {
        '@type': 'Offer',
        name: 'Scale',
        price: '1499',
        priceCurrency: 'USD',
        description: 'Unlimited jobs, 3,000 AI interview minutes, multi-round pipelines, AI coding + integrity timeline, calendar and call campaigns, priority support. Per month.',
      },
    ],
    description: site.description,
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: `${site.url}${item.path}` })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function ArticleJsonLd({
  title,
  description,
  path,
  datePublished,
}: {
  title: string
  description: string
  path: string
  datePublished: string
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: `${site.url}${path}`,
    mainEntityOfPage: `${site.url}${path}`,
    datePublished,
    dateModified: datePublished,
    author: { '@type': 'Person', name: 'Shivam Sharma', jobTitle: 'Founder', worksFor: { '@type': 'Organization', name: site.name } },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function HowToJsonLd({ name, steps }: { name: string; steps: { name: string; text: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
