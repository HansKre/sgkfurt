import { publicEnv } from '~/env'

const UMAMI_SRC = 'https://cloud.umami.is/script.js'

/** Umami (cookielos, ohne Consent-Banner). Nur aktiv, wenn eine Website-ID gesetzt ist. */
export function analyticsScripts() {
  const websiteId = publicEnv.VITE_UMAMI_WEBSITE_ID
  if (!websiteId) return []
  return [{ src: UMAMI_SRC, defer: true, 'data-website-id': websiteId }]
}
