// Phase 01 locked acceptance tests: SEO + analytics on the built site.
// Run after a production build made the way scope.md "Gate runs" does:
//   env -u VERCEL_ENV -u NEXT_PUBLIC_NOINDEX NEXT_PUBLIC_SITE_URL=https://hireonto.com NEXT_PUBLIC_GA_ID=G-TEST123 npx next build
//   node --test --test-timeout=300000 tests/seo.test.mjs
import { spawn } from 'node:child_process'
import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'

const PORT = 3997
const LOCAL = `http://localhost:${PORT}`
const ORIGIN = 'https://hireonto.com'
const GA_ID = 'G-TEST123'
const AHREFS_KEY = 'i1oS7WjoPpnYZggRMSfCtg'

let server
let exited = null
let sitemapPaths = []

async function get(path) {
  const res = await fetch(`${LOCAL}${path}`, { signal: AbortSignal.timeout(15000), redirect: 'manual' })
  return { status: res.status, type: res.headers.get('content-type') ?? '', body: await res.text() }
}

function metaContent(html, attr, key) {
  const re = new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`, 'g')
  return [...html.matchAll(re)].map((m) => (m[0].match(/content="([^"]*)"/) ?? [])[1])
}

function canonicals(html) {
  return [...html.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => (m[0].match(/href="([^"]*)"/) ?? [])[1])
}

function title(html) {
  return (html.match(/<title>([^<]*)<\/title>/) ?? [])[1]
}

before(async () => {
  const busy = await fetch(`${LOCAL}/`, { signal: AbortSignal.timeout(2000) }).then(() => true, () => false)
  assert.equal(busy, false, `port ${PORT} is already in use; stop the stray server first`)
  const env = { ...process.env, NEXT_PUBLIC_SITE_URL: ORIGIN, NEXT_PUBLIC_GA_ID: GA_ID }
  delete env.VERCEL_ENV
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
  const sm = await get('/sitemap.xml')
  sitemapPaths = [...sm.body.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, '') || '/')
})

after(() => {
  if (server) {
    try { process.kill(-server.pid, 'SIGTERM') } catch {}
  }
})

test('robots.txt allows crawling, blocks /api/, and points to the canonical sitemap', async () => {
  const r = await get('/robots.txt')
  assert.equal(r.status, 200)
  assert.match(r.body, /User-Agent: \*/i)
  assert.match(r.body, /^Allow: \/$/m)
  assert.match(r.body, /^Disallow: \/api\/$/m)
  assert.match(r.body, new RegExp(`^Sitemap: ${ORIGIN}/sitemap\\.xml$`, 'm'))
  assert.doesNotMatch(r.body, /localhost/)
})

test('sitemap.xml lists every public page on https://hireonto.com only', async () => {
  const r = await get('/sitemap.xml')
  assert.equal(r.status, 200)
  const locs = [...r.body.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])
  assert.ok(locs.length >= 18, `expected at least 18 URLs, got ${locs.length}`)
  for (const loc of locs) assert.ok(loc === ORIGIN || loc.startsWith(`${ORIGIN}/`), `bad sitemap URL ${loc}`)
  for (const p of ['/pricing', '/features', '/agents', '/demo', '/faq', '/product/ai-interviews', '/solutions/tech-hiring']) {
    assert.ok(locs.includes(`${ORIGIN}${p}`), `sitemap is missing ${p}`)
  }
  assert.equal(new Set(locs).size, locs.length, 'sitemap has duplicate URLs')
})

test('sitemap.xml covers every page route and every internal link, with valid lastmod dates', async () => {
  const { readFileSync } = await import('node:fs')
  const manifest = JSON.parse(readFileSync(new URL('../.next/app-path-routes-manifest.json', import.meta.url), 'utf8'))
  const staticPages = Object.entries(manifest)
    .filter(([k, v]) => k.endsWith('/page') && !v.includes('[') && !v.startsWith('/_'))
    .map(([, v]) => v)
  assert.ok(staticPages.length >= 12, `expected 12+ static page routes, got ${staticPages.length}`)
  for (const p of staticPages) assert.ok(sitemapPaths.includes(p), `page route ${p} is missing from sitemap.xml`)

  // Header and footer menus link every product and solution page, so the home page's internal links cover the dynamic routes.
  const home = (await get('/')).body
  const links = new Set(
    [...home.matchAll(/<a[^>]*href="(\/[^"#?]*)/g)]
      .map((m) => m[1].replace(/\/$/, '') || '/')
      .filter((h) => !h.startsWith('/_next') && !h.startsWith('/api') && !/\.[a-z0-9]+$/i.test(h) && h !== '/contact'),
  )
  assert.ok(links.size >= 15, `expected 15+ internal links on /, got ${links.size}`)
  for (const h of links) assert.ok(sitemapPaths.includes(h), `linked page ${h} is missing from sitemap.xml`)

  const sm = (await get('/sitemap.xml')).body
  const entries = [...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1])
  for (const e of entries) {
    const lastmod = (e.match(/<lastmod>([^<]*)<\/lastmod>/) ?? [])[1]
    assert.ok(lastmod && !Number.isNaN(Date.parse(lastmod)), `sitemap entry has no valid lastmod: ${e.trim().slice(0, 80)}`)
    assert.ok(Date.parse(lastmod) <= Date.now() + 86400000, `sitemap lastmod is in the future: ${lastmod}`)
  }
})

test('every sitemap page is indexable with correct canonical, title, description and social tags', async () => {
  assert.ok(sitemapPaths.length >= 18)
  const titles = new Map()
  for (const path of sitemapPaths) {
    const r = await get(path)
    assert.equal(r.status, 200, `${path} returned ${r.status}`)
    const html = r.body
    assert.doesNotMatch(html, /localhost/, `${path} leaks a localhost URL`)

    for (const robots of metaContent(html, 'name', 'robots')) {
      assert.doesNotMatch(robots, /noindex|nofollow/, `${path} has robots=${robots}`)
    }

    const canon = canonicals(html)
    assert.equal(canon.length, 1, `${path} should have exactly one canonical, has ${canon.length}`)
    const expected = path === '/' ? [ORIGIN, `${ORIGIN}/`] : [`${ORIGIN}${path}`]
    assert.ok(expected.includes(canon[0]), `${path} canonical is ${canon[0]}`)

    const t = title(html)
    assert.ok(t && t.trim().length >= 10, `${path} has no usable <title>`)
    assert.ok(!titles.has(t), `${path} duplicates the title of ${titles.get(t)}: "${t}"`)
    titles.set(t, path)

    const [desc] = metaContent(html, 'name', 'description')
    assert.ok(desc && desc.length >= 50, `${path} meta description missing or under 50 chars`)

    const [ogUrl] = metaContent(html, 'property', 'og:url')
    assert.ok(expected.includes(ogUrl), `${path} og:url is ${ogUrl}`)
    assert.ok(metaContent(html, 'property', 'og:title')[0], `${path} missing og:title`)
    assert.ok(metaContent(html, 'property', 'og:description')[0], `${path} missing og:description`)

    const [ogImage] = metaContent(html, 'property', 'og:image')
    assert.ok(ogImage && ogImage.startsWith(`${ORIGIN}/`), `${path} og:image is ${ogImage}`)
    assert.equal(metaContent(html, 'name', 'twitter:card')[0], 'summary_large_image', `${path} twitter:card`)
    const [twImage] = metaContent(html, 'name', 'twitter:image')
    assert.ok(twImage && twImage.startsWith(`${ORIGIN}/`), `${path} twitter:image is ${twImage}`)

    for (const [label, src] of [['og:image', ogImage], ['twitter:image', twImage]]) {
      const u = new URL(src.replaceAll('&amp;', '&'))
      const img = await get(u.pathname + u.search)
      assert.equal(img.status, 200, `${path} ${label} does not load`)
      assert.match(img.type, /^image\//, `${path} ${label} is not an image`)
    }
  }
})

test('home page structured data has Organization (with logo) and WebSite', async () => {
  const r = await get('/')
  const blocks = [...r.body.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
  const nodes = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]))
  const org = nodes.find((n) => n['@type'] === 'Organization')
  assert.ok(org, 'no Organization JSON-LD')
  assert.equal(org.url.replace(/\/$/, ''), ORIGIN)
  const logo = typeof org.logo === 'string' ? org.logo : org.logo?.url
  assert.ok(logo?.startsWith(`${ORIGIN}/`), 'Organization.logo must be an absolute hireonto.com URL')
  const web = nodes.find((n) => n['@type'] === 'WebSite')
  assert.ok(web, 'no WebSite JSON-LD')
  assert.equal(web.url.replace(/\/$/, ''), ORIGIN)
  const app = nodes.find((n) => n['@type'] === 'SoftwareApplication')
  assert.ok(!app || !app.offers || String(app.offers.price) !== '0', 'SoftwareApplication must not claim price 0')
})

test('Google Analytics and Ahrefs load on every page type', async () => {
  for (const path of ['/', '/pricing', '/product/ai-interviews', '/solutions/tech-hiring', '/demo']) {
    const html = (await get(path)).body
    assert.ok(html.includes(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`), `${path} does not load gtag.js for ${GA_ID}`)
    assert.ok(html.includes(`'config'`) || html.includes(`"config"`) || html.includes(`\\"config\\"`), `${path} does not call gtag config`)
    assert.ok(html.includes('https://analytics.ahrefs.com/analytics.js'), `${path} does not load the Ahrefs script`)
    assert.ok(html.includes(AHREFS_KEY), `${path} does not pass the Ahrefs data-key`)
  }
})

test('a verified demo request sends a GA4 generate_lead event', async () => {
  const html = (await get('/demo')).body
  const chunks = [...new Set([...html.matchAll(/\/_next\/static\/[^"'\s]+\.js/g)].map((m) => m[0]))]
  assert.ok(chunks.length > 0, '/demo references no JS chunks')
  let found = false
  for (const c of chunks) {
    if ((await get(c)).body.includes('generate_lead')) { found = true; break }
  }
  assert.ok(found, 'no JS chunk loaded by /demo sends generate_lead')
})

test('cookie and privacy pages name the analytics tools', async () => {
  for (const path of ['/cookies', '/privacy']) {
    const html = (await get(path)).body
    assert.match(html, /Google Analytics/, `${path} does not mention Google Analytics`)
    assert.match(html, /Ahrefs/, `${path} does not mention Ahrefs`)
  }
})

test('unknown URLs return 404 and are not indexable', async () => {
  const r = await get('/this-page-does-not-exist-xyz')
  assert.equal(r.status, 404)
  assert.match(r.body, /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/)
})
