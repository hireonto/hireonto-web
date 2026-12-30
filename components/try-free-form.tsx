'use client'

import { useState } from 'react'
import { Button } from './ui'

const inputClass =
  'mt-1.5 w-full rounded-xl border border-indigo-200/80 bg-white/80 px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-indigo-400/40'

export function TryFreeForm() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot — humans never fill this
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/try-free', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, name, company, message, website }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error ?? 'Submit failed')
      // Conversion signal for GA4 (only present after cookie consent) — no PII.
      const w = window as unknown as { gtag?: (...args: unknown[]) => void }
      w.gtag?.('event', 'try_free_submit')
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <h3 className="text-xl font-semibold text-ink">You&apos;re in 🎉</h3>
        <p className="mt-2 text-sm text-muted">
          We&apos;ll set up your 3-day free trial workspace and email you shortly at <strong className="text-ink">{email}</strong>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="rounded-2xl bg-white/60 p-6 md:p-8" data-analytics="try-free-form">
      <div className="space-y-4">
        <label className="block text-sm font-medium text-ink/80">
          Work email *
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </label>
        <label className="block text-sm font-medium text-ink/80">
          Full name *
          <input required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} autoComplete="name" />
        </label>
        <label className="block text-sm font-medium text-ink/80">
          Company *
          <input
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
            autoComplete="organization"
          />
        </label>
        <label className="block text-sm font-medium text-ink/80">
          What role are you hiring for? (optional)
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className={inputClass}
            placeholder="e.g. 20 support agents, high application volume…"
          />
        </label>
        {/* Honeypot: hidden from humans, bots fill it and get silently dropped. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
        {error && (
          <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>
        )}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Starting…' : 'Start my 3-day free trial'}
        </Button>
        <p className="text-center text-xs text-muted">
          3-day free trial · No credit card required. We&apos;ll email you the workspace details.
        </p>
      </div>
    </form>
  )
}
