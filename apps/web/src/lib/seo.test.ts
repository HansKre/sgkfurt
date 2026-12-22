import { describe, expect, it } from 'vitest'
import { absoluteUrl, buildSeo, buildTitle, truncateDescription } from './seo'

const siteUrl = 'https://www.sgkfurt.de'

const findContent = (head: ReturnType<typeof buildSeo>, key: string) =>
  head.meta.find(
    (tag) => ('property' in tag && tag.property === key) || ('name' in tag && tag.name === key),
  )

describe('buildTitle', () => {
  it('appends the club name', () => {
    expect(buildTitle('Termine')).toBe('Termine | Segler-Gemeinschaft Kirchentellinsfurt')
  })

  it('falls back to the club name', () => {
    expect(buildTitle()).toBe('Segler-Gemeinschaft Kirchentellinsfurt')
  })
})

describe('truncateDescription', () => {
  it('keeps short text and collapses whitespace', () => {
    expect(truncateDescription('  Hallo\n  Welt ')).toBe('Hallo Welt')
  })

  it('truncates long text at a word boundary', () => {
    const result = truncateDescription('Wort '.repeat(60))
    expect(result.length).toBeLessThanOrEqual(160)
    expect(result.endsWith('Wort…')).toBe(true)
  })
})

describe('absoluteUrl', () => {
  it('resolves paths against the site url', () => {
    expect(absoluteUrl(siteUrl, '/termine')).toBe('https://www.sgkfurt.de/termine')
  })
})

describe('buildSeo', () => {
  it('emits canonical, og and twitter tags', () => {
    const head = buildSeo({
      siteUrl,
      path: '/regatten',
      title: 'Regatten',
      description: 'Ergebnisse',
    })
    expect(head.links).toEqual([{ rel: 'canonical', href: 'https://www.sgkfurt.de/regatten' }])
    expect(findContent(head, 'og:title')).toEqual({ property: 'og:title', content: 'Regatten' })
    expect(findContent(head, 'og:image')).toEqual({
      property: 'og:image',
      content: 'https://www.sgkfurt.de/og-default.jpg',
    })
    expect(findContent(head, 'twitter:card')).toEqual({
      name: 'twitter:card',
      content: 'summary_large_image',
    })
    expect(findContent(head, 'robots')).toBeUndefined()
  })

  it('adds article and noindex tags when requested', () => {
    const head = buildSeo({
      siteUrl,
      path: '/x',
      type: 'article',
      publishedTime: '2026-05-01T10:00:00Z',
      noindex: true,
    })
    expect(findContent(head, 'article:published_time')).toBeDefined()
    expect(findContent(head, 'robots')).toEqual({ name: 'robots', content: 'noindex, nofollow' })
  })
})
