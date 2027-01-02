import { expect, test } from '@playwright/test'

const ROUTES = [
  '/',
  '/neuigkeiten',
  '/neuigkeiten/absegeln-2025',
  '/termine',
  '/regatten',
  '/regatten/absegeln-2025',
  '/galerie',
  '/verein',
  '/vereinsboote',
  '/jugend',
]

const meta = (html: string, attribute: 'name' | 'property', key: string) =>
  new RegExp(`<meta ${attribute}="${key}" content="([^"]*)"`).exec(html)?.[1]

for (const route of ROUTES) {
  test(`server-rendered meta tags for ${route}`, async ({ request }) => {
    const response = await request.get(route)
    expect(response.status()).toBe(200)
    const html = await response.text()

    expect(html).toContain('<html lang="de"')
    expect(html).toMatch(
      /<title>[^<]+Segler-Gemeinschaft Kirchentellinsfurt<\/title>|<title>Segler-Gemeinschaft Kirchentellinsfurt<\/title>/,
    )
    expect(meta(html, 'name', 'description')?.length).toBeGreaterThan(20)
    expect(meta(html, 'property', 'og:title')).toBeTruthy()
    expect(meta(html, 'property', 'og:image')).toMatch(/^https:\/\//)
    expect(meta(html, 'name', 'twitter:card')).toBe('summary_large_image')
    expect(html).toMatch(/<link rel="canonical" href="https:\/\/www\.sgkfurt\.de[^"]*"/)

    const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)]
    expect(jsonLd.length).toBeGreaterThan(0)
    for (const [, body] of jsonLd) {
      expect(() => {
        JSON.parse(body ?? '')
      }).not.toThrow()
    }
  })
}

test('styleguide is not indexed', async ({ request }) => {
  const html = await (await request.get('/styleguide')).text()
  expect(meta(html, 'name', 'robots')).toBe('noindex, nofollow')
})

test('sitemap, robots and calendar feed are served', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.headers()['content-type']).toContain('application/xml')
  expect(await sitemap.text()).toContain('https://www.sgkfurt.de/regatten/absegeln-2025')

  const robots = await request.get('/robots.txt')
  const robotsText = await robots.text()
  expect(robotsText).toContain('Sitemap: https://www.sgkfurt.de/sitemap.xml')
  expect(robotsText).toContain('Disallow: /dokumente/')

  const ics = await request.get('/termine.ics')
  expect(ics.headers()['content-type']).toContain('text/calendar')
  expect(await ics.text()).toContain('BEGIN:VEVENT')
})

test('unknown member document returns 404 with noindex and no-store', async ({ request }) => {
  const response = await request.get('/dokumente/gibt-es-nicht')
  expect(response.status()).toBe(404)
  expect(response.headers()['x-robots-tag']).toContain('noindex')
  expect(response.headers()['cache-control']).toContain('no-store')
})
