'use client'

import { useMemo, useState } from 'react'

const STOP = new Set('the and for with you your our are will have has from this that who can all any per job work team role years year experience required requirements skills ability strong using use used including include includes plus etc into across within about their they them then than such other more most well good excellent knowledge understanding proven track record responsibilities qualifications candidate candidates company business'.split(' '))

function keywords(text: string): string[] {
  const counts = new Map<string, number>()
  for (const raw of text.toLowerCase().match(/[a-z][a-z0-9+#.-]{1,}/g) ?? []) {
    const w = raw.replace(/[.-]+$/, '')
    if (w.length < 3 || STOP.has(w)) continue
    counts.set(w, (counts.get(w) ?? 0) + 1)
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([w]) => w)
}

export function ResumeScoreChecker() {
  const [jd, setJd] = useState('')
  const [resume, setResume] = useState('')
  const [ran, setRan] = useState(false)

  const result = useMemo(() => {
    if (!ran) return null
    const jdKeys = keywords(jd)
    const resumeText = ` ${resume.toLowerCase()} `
    const matched = jdKeys.filter((k) => resumeText.includes(k))
    const missing = jdKeys.filter((k) => !resumeText.includes(k))
    const score = jdKeys.length ? Math.round((matched.length / jdKeys.length) * 100) : 0
    return { score, matched, missing, total: jdKeys.length }
  }, [jd, resume, ran])

  const box = 'w-full rounded-2xl border border-stripe-border bg-white p-4 text-sm leading-relaxed text-ink shadow-sm outline-none focus:border-ink/40'

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <label htmlFor="jd" className="mb-2 block text-sm font-semibold text-ink">Job description</label>
        <textarea id="jd" rows={12} className={box} value={jd} onChange={(e) => { setJd(e.target.value); setRan(false) }} placeholder="Paste the job description here…" />
      </div>
      <div>
        <label htmlFor="resume" className="mb-2 block text-sm font-semibold text-ink">Resume text</label>
        <textarea id="resume" rows={12} className={box} value={resume} onChange={(e) => { setResume(e.target.value); setRan(false) }} placeholder="Paste the resume text here…" />
      </div>
      <div className="lg:col-span-2">
        <button type="button" disabled={!jd.trim() || !resume.trim()} onClick={() => setRan(true)}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40">
          Check keyword fit
        </button>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Runs entirely in your browser — nothing you paste is uploaded or stored. This is a simple keyword-overlap check,
          not an AI evaluation and not a hiring decision.
        </p>
        {result && (
          <div className="mt-6 rounded-2xl border border-stripe-border bg-white p-6 shadow-sm" aria-live="polite">
            <p className="text-4xl font-bold text-ink">{result.score}%</p>
            <p className="mt-1 text-sm text-muted">keyword fit — {result.matched.length} of {result.total} job-description keywords found in the resume.</p>
            {result.matched.length > 0 && (
              <p className="mt-4 text-sm leading-relaxed text-muted"><strong className="text-ink">Matched:</strong> {result.matched.join(', ')}</p>
            )}
            {result.missing.length > 0 && (
              <p className="mt-2 text-sm leading-relaxed text-muted"><strong className="text-ink">Missing:</strong> {result.missing.join(', ')}</p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Keywords alone miss context, seniority and evidence. HireOnto&apos;s Onric scores candidate–role fit with written
              reasoning, then Tovia interviews the shortlist by voice — recruiters make the final call.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
