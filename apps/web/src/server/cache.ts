import { setResponseHeader } from '@tanstack/react-start/server'

/** CDN-Cache: 5 min frisch, danach bis zu 1 Tag im Hintergrund aktualisieren. */
export const PUBLIC_CACHE_CONTROL = 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400'

export function setPublicCache() {
  setResponseHeader('Cache-Control', PUBLIC_CACHE_CONTROL)
  setResponseHeader('Netlify-CDN-Cache-Control', PUBLIC_CACHE_CONTROL)
}
