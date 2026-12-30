'use client'

import { useState, useSyncExternalStore } from 'react'
import Script from 'next/script'

const CONSENT_KEY = 'hireonto-analytics-consent'
// Measurement IDs are public identifiers, not secrets. Env var can override.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-BY0Y4ZYN2Y'

type Consent = 'accepted' | 'declined' | null

function readStoredConsent(): Consent {
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY)
    return stored === 'accepted' || stored === 'declined' ? stored : null
  } catch {
    return null
  }
}

function subscribe() {
  return () => {}
}

/**
 * Google Analytics 4, gated twice:
 * 1. a measurement ID is configured (code default, env override), and
 * 2. the visitor must accept the cookie banner.
 * Vercel Web Analytics (cookieless, aggregate) is loaded separately in the
 * root layout and does not depend on this consent.
 */
export function AnalyticsConsent() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const storedConsent = useSyncExternalStore(subscribe, readStoredConsent, () => null)
  const [choice, setChoice] = useState<Consent>(null)
  const consent = choice ?? storedConsent

  if (!GA_ID) return null

  const choose = (value: Exclude<Consent, null>) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value)
    } catch {
      // Ignore storage errors; consent still applies for this page view.
    }
    setChoice(value)
  }

  return (
    <>
      {consent === 'accepted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
      {mounted && consent === null && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur sm:inset-x-auto sm:right-6 sm:mx-0"
        >
          <p className="text-sm leading-relaxed text-neutral-700">
            We use Google Analytics cookies to understand how visitors use this site. Vercel Web Analytics
            (aggregate, cookieless) runs either way. See our{' '}
            <a href="/cookies" className="font-medium underline underline-offset-2">
              Cookie Policy
            </a>
            .
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => choose('accepted')}
              className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose('declined')}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  )
}
