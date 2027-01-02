import { describe, expect, it } from 'vitest'
import { buildRobots, buildSitemap } from './sitemap'

const siteUrl = 'https://www.sgkfurt.de'

describe('buildSitemap', () => {
  it('renders absolute urls with lastmod and priority', () => {
    const xml = buildSitemap(siteUrl, [
      { path: '/', priority: 1 },
      { path: '/regatten/absegeln-2025', lastModified: '2025-10-14T10:00:00Z' },
    ])
    expect(xml).toContain('<loc>https://www.sgkfurt.de/</loc><priority>1.0</priority>')
    expect(xml).toContain(
      '<loc>https://www.sgkfurt.de/regatten/absegeln-2025</loc><lastmod>2025-10-14</lastmod>',
    )
  })

  it('escapes special characters', () => {
    expect(buildSitemap(siteUrl, [{ path: '/a?b=1&c=2' }])).toContain('&amp;c=2')
  })
})

describe('buildRobots', () => {
  it('points to the sitemap and hides the styleguide and member documents', () => {
    const robots = buildRobots(siteUrl)
    expect(robots).toContain('Sitemap: https://www.sgkfurt.de/sitemap.xml')
    expect(robots).toContain('Disallow: /styleguide')
    expect(robots).toContain('Disallow: /dokumente/')
  })
})
