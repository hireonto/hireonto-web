import { NextResponse } from 'next/server'
import { z } from 'zod'
import { parseBusinessEmail } from '@/lib/business-email'
import { sendTryFreeLeadEmail } from '@/lib/mail'
import { rateLimit } from '@/lib/rate-limit'

const bodySchema = z.object({
  email: z.string().min(5).max(320),
  name: z.string().min(2).max(120),
  company: z.string().min(2).max(160),
  message: z.string().max(2000).optional(),
  website: z.string().max(200).optional(), // honeypot
})

/**
 * Low-friction "Try free" lead capture: no OTP step (that was killing
 * conversions). Spam controls kept: honeypot (silent drop), business-email
 * validation (personal inboxes blocked), per-email + per-IP rate limits.
 */
export async function POST(req: Request) {
  try {
    const json = await req.json()
    const parsed = bodySchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 })
    }
    if (parsed.data.website) {
      return NextResponse.json({ ok: true }) // honeypot tripped — pretend success
    }

    const emailCheck = parseBusinessEmail(parsed.data.email)
    if (!emailCheck.ok) {
      return NextResponse.json({ error: emailCheck.reason }, { status: 400 })
    }

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const [byEmail, byIp] = await Promise.all([
      rateLimit(`tryfree:email:${emailCheck.email}`, 3, 24 * 60 * 60_000),
      rateLimit(`tryfree:ip:${ip}`, 10, 24 * 60 * 60_000),
    ])
    if (!byEmail.allowed || !byIp.allowed) {
      return NextResponse.json({ error: 'Already requested recently — check your inbox, we will email you shortly.' }, { status: 429 })
    }

    await sendTryFreeLeadEmail({
      email: emailCheck.email,
      name: parsed.data.name.trim(),
      company: parsed.data.company.trim(),
      message: parsed.data.message?.trim(),
    })

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[try-free]', e)
    return NextResponse.json({ error: 'Could not submit. Please try again.' }, { status: 500 })
  }
}
