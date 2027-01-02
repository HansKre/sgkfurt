import {
  buildContentDisposition,
  isAllowedSanityFileUrl,
  isInlineSafeMimeType,
  isValidMemberDocumentSlug,
} from '~/lib/memberDocument'

export type MemberDocumentRecord = {
  title: string
  url: string | null
  originalFilename: string | null
  mimeType: string | null
  extension: string | null
  size: number | null
}

export type MemberDocumentDeps = {
  projectId: string
  dataset: string
  fetchDocument: (slug: string) => Promise<MemberDocumentRecord | null>
  fetchFile: (url: string) => Promise<Response>
  log: (message: string, error?: unknown) => void
}

const BASE_SECURITY_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
} as const

function plainError(status: 404 | 502, message: string, method: 'GET' | 'HEAD'): Response {
  return new Response(method === 'HEAD' ? null : message, {
    status,
    headers: {
      ...BASE_SECURITY_HEADERS,
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}

export async function handleMemberDocumentRequest(
  slug: string,
  method: 'GET' | 'HEAD',
  deps: MemberDocumentDeps,
): Promise<Response> {
  if (!isValidMemberDocumentSlug(slug)) {
    return plainError(404, 'Dokument nicht gefunden.', method)
  }

  let doc: MemberDocumentRecord | null
  try {
    doc = await deps.fetchDocument(slug)
  } catch (error) {
    deps.log('Mitgliedsdokument: Sanity-Abfrage fehlgeschlagen', error)
    return plainError(502, 'Dokument konnte nicht geladen werden.', method)
  }

  if (!doc?.url) {
    return plainError(404, 'Dokument nicht gefunden.', method)
  }

  if (!isAllowedSanityFileUrl(doc.url, deps.projectId, deps.dataset)) {
    deps.log(`Mitgliedsdokument: Unerlaubte Asset-URL blockiert für "${slug}"`)
    return plainError(502, 'Dokument konnte nicht geladen werden.', method)
  }

  let upstream: Response
  try {
    upstream = await deps.fetchFile(doc.url)
  } catch (error) {
    deps.log(`Mitgliedsdokument: Download fehlgeschlagen für "${slug}"`, error)
    return plainError(502, 'Dokument konnte nicht geladen werden.', method)
  }

  if (!upstream.ok) {
    deps.log(`Mitgliedsdokument: Upstream-Status ${upstream.status} für "${slug}"`)
    if (upstream.body) void upstream.body.cancel()
    return plainError(502, 'Dokument konnte nicht geladen werden.', method)
  }

  const mimeType =
    doc.mimeType ?? upstream.headers.get('content-type') ?? 'application/octet-stream'
  const inline = isInlineSafeMimeType(mimeType)
  const fallbackName = doc.extension ? `${slug}.${doc.extension}` : slug
  const filename = doc.originalFilename ?? fallbackName

  const headers = new Headers({
    ...BASE_SECURITY_HEADERS,
    'Content-Type': mimeType,
    'Content-Disposition': buildContentDisposition(filename, inline),
  })

  const contentLength =
    upstream.headers.get('content-length') ?? (doc.size !== null ? String(doc.size) : null)
  if (contentLength) {
    headers.set('Content-Length', contentLength)
  }
  if (!inline) {
    headers.set('Content-Security-Policy', "default-src 'none'; sandbox")
  }

  if (method === 'HEAD') {
    if (upstream.body) void upstream.body.cancel()
    return new Response(null, { status: 200, headers })
  }

  return new Response(upstream.body, { status: 200, headers })
}
