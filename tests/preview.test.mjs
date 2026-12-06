// Phase 01 locked acceptance test: a Vercel preview build must not be indexed or tracked.
// Run after a build made with VERCEL_ENV=preview (see scope.md "Gate runs"):
//   env -u NEXT_PUBLIC_NOINDEX VERCEL_ENV=preview NEXT_PUBLIC_SITE_URL=https://hireonto.com NEXT_PUBLIC_GA_ID=G-TEST123 npx next build
//   node --test --test-timeout=300000 tests/preview.test.mjs
import { spawn } from 'node:child_process'
import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'

const PORT = 3996
const LOCAL = `http://localhost:${PORT}`

let server
let exited = null

async function get(path) {
  const res = await fetch(`${LOCAL}${path}`, { signal: AbortSignal.timeout(15000), redirect: 'manual' })
  return { status: res.status, body: await res.text() }
}

before(async () => {
  const busy = await fetch(`${LOCAL}/`, { signal: AbortSignal.timeout(2000) }).then(() => true, () => false)
  assert.equal(busy, false, `port ${PORT} is already in use; stop the stray server first`)
  const env = { ...process.env, VERCEL_ENV: 'preview', NEXT_PUBLIC_SITE_URL: 'https://hireonto.com', NEXT_PUBLIC_GA_ID: 'G-TEST123' }
  delete env.NEXT_PUBLIC_NOINDEX
  server = spawn('npx', ['next', 'start', '-p', String(PORT)], { env, stdio: 'ignore', detached: true })
  server.on('exit', (code) => { exited = code })
  const deadline = Date.now() + 60000
  for (;;) {
    if (exited !== null) throw new Error(`next start exited early with code ${exited}`)
    try {
      const r = await fetch(`${LOCAL}/robots.txt`, { signal: AbortSignal.timeout(2000) })
      if (r.ok) break
    } catch {}
    if (Date.now() > deadline) throw new Error('next start did not come up on port ' + PORT)
    await new Promise((r) => setTimeout(r, 500))
  }
})

after(() => {
  if (server) {
    try { process.kill(-server.pid, 'SIGTERM') } catch {}
  }
})

test('preview robots.txt blocks all crawling', async () => {
  const r = await get('/robots.txt')
  assert.equal(r.status, 200)
  assert.match(r.body, /^Disallow: \/$/m)
  assert.doesNotMatch(r.body, /^Allow: \/$/m)
})

test('preview pages are noindex and load no analytics', async () => {
  for (const path of ['/', '/pricing', '/product/ai-interviews', '/demo']) {
    const html = (await get(path)).body
    const robots = [...html.matchAll(/<meta[^>]*name="robots"[^>]*>/g)].map((m) => m[0])
    assert.ok(robots.length >= 1, `${path} has no robots meta`)
    for (const tag of robots) assert.match(tag, /noindex/, `${path} robots meta is ${tag}`)
    assert.ok(!html.includes('googletagmanager.com'), `${path} loads Google Analytics on a preview`)
    assert.ok(!html.includes('analytics.ahrefs.com'), `${path} loads Ahrefs on a preview`)
  }
})
