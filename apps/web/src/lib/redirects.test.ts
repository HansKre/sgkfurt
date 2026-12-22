import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { STATIC_PATHS } from './sitemap'

const toml = readFileSync(resolve(import.meta.dirname, '../../../../netlify.toml'), 'utf8')
const redirects = [...toml.matchAll(/from = "([^"]+)"\s+to = "([^"]+)"\s+status = (\d+)/g)].map(
  ([, from, to, status]) => ({ from: from ?? '', to: to ?? '', status: Number(status) }),
)
const knownPaths = new Set(STATIC_PATHS.map((entry) => entry.path))

describe('netlify legacy redirects', () => {
  it('covers every page of the old site', () => {
    const sources = redirects.map((redirect) => redirect.from)
    for (const page of [
      'index',
      'verein',
      'vorstand',
      'beitraege',
      'kontakt',
      'events',
      'regatta',
      'kindersegeln',
      'ferienprogramm',
      'anleitungen',
      'spenden',
      'impressum',
      'bilder',
    ]) {
      expect(sources).toContain(`/${page}.html`)
    }
  })

  it('points relative redirects at existing routes with 301', () => {
    for (const redirect of redirects.filter((entry) => entry.to.startsWith('/'))) {
      expect(knownPaths, redirect.from).toContain(redirect.to.split('#')[0])
      expect(redirect.status).toBe(301)
    }
  })
})
