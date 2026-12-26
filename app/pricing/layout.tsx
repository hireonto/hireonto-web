import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SoftwareJsonLd } from '@/components/json-ld'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'AI Interview Software Pricing — From $499/mo',
  description:
    'Transparent AI hiring pricing: Growth $499/mo, Scale $1,499/mo, Enterprise custom. Resume screening, voice interviews and proctoring included. No quote required.',
  path: '/pricing',
  keywords: ['AI hiring pricing', 'interview software cost', 'recruiting automation'],
})

export default function PricingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SoftwareJsonLd />
      {children}
    </>
  )
}
