import { describe, expect, it } from 'vitest'
import {
  buildContentDisposition,
  isAllowedSanityFileUrl,
  isInlineSafeMimeType,
  isValidMemberDocumentSlug,
  sanitizeFilename,
} from './memberDocument'

describe('isValidMemberDocumentSlug', () => {
  it.each(['mitgliedsantrag', 'sepa-lastschrift-2027', 'a', '123'])('accepts %s', (slug) => {
    expect(isValidMemberDocumentSlug(slug)).toBe(true)
  })

  it.each([
    '',
    'Mitgliedsantrag',
    '-start',
    'end-',
    'double--dash',
    '../secret',
    'a/b',
    'a'.repeat(97),
    'äöü',
  ])('rejects %s', (slug) => {
    expect(isValidMemberDocumentSlug(slug)).toBe(false)
  })
})

describe('isAllowedSanityFileUrl', () => {
  it('accepts matching Sanity CDN file URL', () => {
    expect(
      isAllowedSanityFileUrl(
        'https://cdn.sanity.io/files/proj123/production/abc123.pdf',
        'proj123',
        'production',
      ),
    ).toBe(true)
  })

  it.each([
    'http://cdn.sanity.io/files/proj123/production/abc123.pdf',
    'https://evil.example/files/proj123/production/abc123.pdf',
    'https://cdn.sanity.io/files/other/production/abc123.pdf',
    'https://cdn.sanity.io/files/proj123/staging/abc123.pdf',
    'https://cdn.sanity.io/files/proj123/production/../secret.pdf',
    'not-a-url',
  ])('rejects %s', (url) => {
    expect(isAllowedSanityFileUrl(url, 'proj123', 'production')).toBe(false)
  })
})

describe('sanitizeFilename & buildContentDisposition', () => {
  it('strips CRLF, null bytes, quotes and path separators', () => {
    expect(sanitizeFilename('a\r\nb\0c/d\\e"f.pdf')).toBe('abc_d_e_f.pdf')
    expect(sanitizeFilename('   ')).toBe('dokument')
  })

  it('builds RFC-5987 Content-Disposition for inline PDF and umlaut attachment', () => {
    expect(buildContentDisposition('Mitgliedsantrag.pdf', true)).toBe(
      'inline; filename="Mitgliedsantrag.pdf"; filename*=UTF-8\'\'Mitgliedsantrag.pdf',
    )
    expect(buildContentDisposition('Beiträge & Gebühren.docx', false)).toContain(
      'attachment; filename="Beitra_ge & Gebu_hren.docx"; filename*=UTF-8\'\'Beitr%C3%A4ge%20%26%20Geb%C3%BChren.docx',
    )
  })
})

describe('isInlineSafeMimeType', () => {
  it('allows only application/pdf inline', () => {
    expect(isInlineSafeMimeType('application/pdf')).toBe(true)
    expect(isInlineSafeMimeType('application/pdf; charset=binary')).toBe(true)
    expect(isInlineSafeMimeType('text/html')).toBe(false)
    expect(isInlineSafeMimeType('image/svg+xml')).toBe(false)
    expect(isInlineSafeMimeType('application/octet-stream')).toBe(false)
  })
})
