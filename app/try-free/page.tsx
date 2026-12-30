import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/motion'
import { TryFreeForm } from '@/components/try-free-form'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Try HireOnto Free for 3 Days',
  description:
    'Start a 3-day free HireOnto trial: Onric resume screening and Tovia 24/7 AI voice interviews on your own open roles. No credit card required, no sales call needed.',
  path: '/try-free',
})

export default function TryFreePage() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
        <FadeIn>
          <h1 className="text-4xl font-semibold tracking-tight text-ink">Try HireOnto free for 3 days</h1>
          <p className="mt-4 text-lg text-muted">
            See Onric screen resumes and Tovia run AI voice interviews on one of your own open roles — in a 3-day free
            trial workspace, set up for your team. No credit card required, no sales call needed.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-muted">
            <li>• Tell us your work email — that&apos;s it, no verification codes</li>
            <li>• We set up your workspace and email you the details — full access for 3 days</li>
            <li>• Your recruiters keep the final hiring decision, always</li>
          </ul>
          <p className="mt-8 text-sm text-muted">
            Prefer a guided walkthrough first?{' '}
            <Link href="/demo" className="font-semibold text-ink underline">
              Book a demo
            </Link>
            .
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="stripe-panel rounded-2xl">
            <TryFreeForm />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
