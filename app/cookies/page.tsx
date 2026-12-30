import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Cookie Policy',
  description: 'How HireOnto uses cookies and similar technologies on the marketing website.',
  path: '/cookies',
})

export default function CookiesPage() {
  return (
    <article className="prose-legal mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      <h1>Cookie Policy</h1>
      <p>Last updated: December 30, 2026</p>
      <p>
        Our marketing site uses minimal cookies. The HireOnto application may use session and security cookies when you
        sign in at the app URL.
      </p>
      <h2>Marketing site</h2>
      <ul>
        <li>Essential cookies for load balancing or security (if enabled by your host).</li>
        <li>We do not use third-party advertising cookies on this marketing site by default.</li>
      </ul>
      <h2>Analytics</h2>
      <p>
        We use Vercel Web Analytics and Speed Insights, provided by our hosting provider Vercel, to understand how
        many people visit this site, which pages they view, where visits come from (for example a search engine or a
        link), and general device, browser, and country information, as well as page performance. This measurement
        is aggregated, does not use advertising cookies, and is not used to build advertising profiles or sold to
        third parties. We do not use third-party advertising cookies on this marketing site.
      </p>
      <p>
        We also use Google Analytics (GA4) to measure visits and page usage. Google Analytics sets cookies in your
        browser, so it loads only after you accept our cookie banner; if you decline, it does not run. We configure
        it with IP anonymization and do not use it for advertising profiles.
      </p>
    </article>
  )
}
