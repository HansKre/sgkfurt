import { describe, expect, it, vi } from 'vitest'
import {
  type MemberDocumentDeps,
  type MemberDocumentRecord,
  handleMemberDocumentRequest,
} from './memberDocumentHandler'

const baseDoc: MemberDocumentRecord = {
  title: 'Mitgliedsantrag',
  url: 'https://cdn.sanity.io/files/proj123/production/file-abc.pdf',
  originalFilename: 'mitgliedsantrag.pdf',
  mimeType: 'application/pdf',
  extension: 'pdf',
  size: 11,
}

function makeDeps(overrides: Partial<MemberDocumentDeps> = {}): MemberDocumentDeps {
  return {
    projectId: 'proj123',
    dataset: 'production',
    fetchDocument: vi.fn().mockResolvedValue(baseDoc),
    fetchFile: vi
      .fn()
      .mockResolvedValue(
        new Response('hello-world', {
          status: 200,
          headers: { 'content-type': 'application/pdf' },
        }),
      ),
    log: vi.fn(),
    ...overrides,
  }
}

describe('handleMemberDocumentRequest', () => {
  it('streams a PDF inline with no-store and noindex headers', async () => {
    const response = await handleMemberDocumentRequest('mitgliedsantrag', 'GET', makeDeps())
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('application/pdf')
    expect(response.headers.get('content-disposition')).toBe(
      'inline; filename="mitgliedsantrag.pdf"; filename*=UTF-8\'\'mitgliedsantrag.pdf',
    )
    expect(response.headers.get('cache-control')).toBe('no-store, max-age=0')
    expect(response.headers.get('netlify-cdn-cache-control')).toBe('no-store')
    expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow, noarchive')
    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
    expect(response.headers.get('content-security-policy')).toBeNull()
    expect(await response.text()).toBe('hello-world')
  })

  it('forces attachment and sandbox CSP for non-PDF files including HTML and SVG', async () => {
    for (const [mimeType, filename] of [
      ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'antrag.docx'],
      ['text/html', 'page.html'],
      ['image/svg+xml', 'diagram.svg'],
    ] as const) {
      const deps = makeDeps({
        fetchDocument: vi.fn().mockResolvedValue({
          ...baseDoc,
          mimeType,
          originalFilename: filename,
        }),
      })
      const response = await handleMemberDocumentRequest('test-doc', 'GET', deps)
      expect(response.status).toBe(200)
      expect(response.headers.get('content-disposition')).toMatch(/^attachment;/)
      expect(response.headers.get('content-security-policy')).toBe("default-src 'none'; sandbox")
    }
  })

  it('returns headers without body for HEAD requests', async () => {
    const response = await handleMemberDocumentRequest('mitgliedsantrag', 'HEAD', makeDeps())
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('application/pdf')
    expect(await response.text()).toBe('')
  })

  it('returns 404 with noindex and no-store for invalid or unknown slugs', async () => {
    const deps = makeDeps({ fetchDocument: vi.fn().mockResolvedValue(null) })

    const invalid = await handleMemberDocumentRequest('INVALID_SLUG', 'GET', deps)
    expect(invalid.status).toBe(404)
    expect(invalid.headers.get('x-robots-tag')).toContain('noindex')
    expect(invalid.headers.get('cache-control')).toContain('no-store')

    const missing = await handleMemberDocumentRequest('gibt-es-nicht', 'GET', deps)
    expect(missing.status).toBe(404)
    expect(missing.headers.get('x-robots-tag')).toContain('noindex')
  })

  it('blocks non-Sanity asset URLs (SSRF protection)', async () => {
    const deps = makeDeps({
      fetchDocument: vi.fn().mockResolvedValue({
        ...baseDoc,
        url: 'https://internal.example/secret',
      }),
    })
    const response = await handleMemberDocumentRequest('mitgliedsantrag', 'GET', deps)
    expect(response.status).toBe(502)
    expect(deps.fetchFile).not.toHaveBeenCalled()
  })

  it('returns 502 when upstream returns an error status', async () => {
    const deps = makeDeps({
      fetchFile: vi.fn().mockResolvedValue(new Response('fail', { status: 500 })),
    })
    const response = await handleMemberDocumentRequest('mitgliedsantrag', 'GET', deps)
    expect(response.status).toBe(502)
    expect(response.headers.get('x-robots-tag')).toContain('noindex')
  })
})
