export const MEMBER_DOCUMENT_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const MAX_SLUG_LENGTH = 96

export function isValidMemberDocumentSlug(slug: string): boolean {
  return slug.length > 0 && slug.length <= MAX_SLUG_LENGTH && MEMBER_DOCUMENT_SLUG_RE.test(slug)
}

/** SSRF-Schutz: erlaubt ausschließlich Dateien dieses Sanity-Projekts und Datasets. */
export function isAllowedSanityFileUrl(raw: string, projectId: string, dataset: string): boolean {
  if (!projectId || !dataset) return false
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return false
  }
  if (url.protocol !== 'https:' || url.hostname !== 'cdn.sanity.io') {
    return false
  }
  if (url.pathname.includes('..') || raw.includes('\\')) {
    return false
  }
  return url.pathname.startsWith(`/files/${projectId}/${dataset}/`)
}

export function sanitizeFilename(raw: string): string {
  const cleaned = raw
    .replaceAll('\r', '')
    .replaceAll('\n', '')
    .replaceAll('\0', '')
    .replaceAll('/', '_')
    .replaceAll('\\', '_')
    .replaceAll('"', '_')
    .trim()
  return cleaned.length > 0 ? cleaned : 'dokument'
}

function toAsciiFallback(filename: string): string {
  const ascii = filename
    .normalize('NFKD')
    .replace(/[^\x20-\x7E]/g, '_')
    .replaceAll('"', '_')
    .trim()
  return ascii.length > 0 ? ascii : 'dokument'
}

export function buildContentDisposition(filename: string, inline: boolean): string {
  const safe = sanitizeFilename(filename)
  const fallback = toAsciiFallback(safe)
  const encoded = encodeURIComponent(safe).replace(
    /['()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  )
  return `${inline ? 'inline' : 'attachment'}; filename="${fallback}"; filename*=UTF-8''${encoded}`
}

/** Nur PDF darf inline unter unserer Origin angezeigt werden (Schutz vor HTML-/SVG-XSS). */
export function isInlineSafeMimeType(mimeType: string): boolean {
  return mimeType.split(';', 1)[0]?.trim().toLowerCase() === 'application/pdf'
}
