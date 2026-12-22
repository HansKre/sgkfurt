import { describe, expect, it } from 'vitest'
import { breadcrumbJsonLd, eventJsonLd, organizationJsonLd, serializeJsonLd } from './jsonLd'

const siteUrl = 'https://www.sgkfurt.de'

describe('serializeJsonLd', () => {
  it('escapes characters that could break out of a script tag', () => {
    const result = serializeJsonLd({ name: '</script><script>alert(1)</script>&' })
    expect(result).not.toContain('<')
    expect(result).not.toContain('>')
    expect(result).not.toContain('&')
    expect(JSON.parse(result)).toEqual({ name: '</script><script>alert(1)</script>&' })
  })
})

describe('organizationJsonLd', () => {
  it('describes a sports organization', () => {
    expect(organizationJsonLd(siteUrl)).toMatchObject({
      '@type': 'SportsOrganization',
      url: siteUrl,
      foundingDate: '1969',
    })
  })
})

describe('breadcrumbJsonLd', () => {
  it('numbers items and resolves urls', () => {
    const result = breadcrumbJsonLd(siteUrl, [
      { name: 'Start', path: '/' },
      { name: 'Regatten', path: '/regatten' },
    ])
    expect(result.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Start', item: 'https://www.sgkfurt.de/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Regatten',
        item: 'https://www.sgkfurt.de/regatten',
      },
    ])
  })
})

describe('eventJsonLd', () => {
  it('omits optional fields when missing', () => {
    const result = eventJsonLd(siteUrl, {
      title: 'Ansegeln',
      start: '2026-05-01',
      path: '/termine',
    })
    expect(result).not.toHaveProperty('endDate')
    expect(result).not.toHaveProperty('description')
    expect(result).toMatchObject({ '@type': 'Event', name: 'Ansegeln' })
  })
})
