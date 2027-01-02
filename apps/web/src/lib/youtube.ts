const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
])

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{6,20}$/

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
