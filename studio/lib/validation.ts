const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
])

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{6,20}$/

export const MEMBER_DOCUMENT_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** 5 MB – bleibt sicher unter dem 6-MB-Antwortlimit von Netlify Functions. */
export const MEMBER_DOCUMENT_MAX_BYTES = 5 * 1024 * 1024

export function isYouTubeUrl(raw: string): boolean {
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return false
  }
  if (url.protocol !== 'https:' || !YOUTUBE_HOSTS.has(url.hostname)) {
    return false
  }
  if (url.hostname === 'youtu.be') {
    const id = url.pathname.slice(1)
    return YOUTUBE_ID_RE.test(id)
  }
  if (url.pathname === '/watch') {
    const videoId = url.searchParams.get('v')
    return videoId !== null && YOUTUBE_ID_RE.test(videoId)
  }
  const match = /^\/(?:shorts|embed|live)\/([^/]+)\/?$/.exec(url.pathname)
  return match?.[1] !== undefined && YOUTUBE_ID_RE.test(match[1])
}

export function normalizeDocumentSlug(input: string): string {
  return input
    .toLowerCase()
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
    .replace(/-+$/g, '')
}
