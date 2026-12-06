// Phase 01 locked unit tests: which deployments may be indexed and tracked, and which origin is canonical.
// lib/indexing.ts must have no imports so Node can load it with built-in type stripping.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canonicalOrigin, isProductionSite } from '../lib/indexing.ts'

test('canonical origin defaults to https://hireonto.com', () => {
  assert.equal(canonicalOrigin({}), 'https://hireonto.com')
  assert.equal(canonicalOrigin({ VERCEL_PROJECT_PRODUCTION_URL: 'hireonto-web.vercel.app' }), 'https://hireonto.com')
})

test('NEXT_PUBLIC_SITE_URL overrides the origin, without a trailing slash', () => {
  assert.equal(canonicalOrigin({ NEXT_PUBLIC_SITE_URL: 'https://staging.hireonto.com/' }), 'https://staging.hireonto.com')
  assert.equal(canonicalOrigin({ NEXT_PUBLIC_SITE_URL: '' }), 'https://hireonto.com')
})

test('Vercel production and non-Vercel builds are the production site', () => {
  assert.equal(isProductionSite({}), true)
  assert.equal(isProductionSite({ VERCEL_ENV: '' }), true)
  assert.equal(isProductionSite({ VERCEL_ENV: 'production' }), true)
})

test('Vercel preview and development deployments are not the production site', () => {
  assert.equal(isProductionSite({ VERCEL_ENV: 'preview' }), false)
  assert.equal(isProductionSite({ VERCEL_ENV: 'development' }), false)
})

test('NEXT_PUBLIC_NOINDEX=1 turns off indexing and tracking anywhere', () => {
  assert.equal(isProductionSite({ NEXT_PUBLIC_NOINDEX: '1' }), false)
  assert.equal(isProductionSite({ VERCEL_ENV: 'production', NEXT_PUBLIC_NOINDEX: '1' }), false)
})
