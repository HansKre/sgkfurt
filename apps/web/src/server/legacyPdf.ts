import { sanityFetch } from '~/sanity/fetch'
import { DOWNLOAD_URL_QUERY } from '~/sanity/queries'
import { PUBLIC_CACHE_CONTROL } from './cache'

/**
 * PDF-Adressen der alten Seite (Flyer, QR-Codes, Lesezeichen) → aktuelle Datei des
 * jeweiligen Download-Dokuments in Sanity. 302 statt 301: tauscht jemand im Studio die
 * Datei aus, ändert sich die CDN-Adresse, die alte Adresse zeigt trotzdem auf die neue Datei.
 */
export async function redirectToDownload(downloadId: string, fallbackPath: string) {
  const url = await sanityFetch(DOWNLOAD_URL_QUERY, { id: downloadId })
  return new Response(null, {
    status: 302,
    headers: { Location: url ?? fallbackPath, 'Cache-Control': PUBLIC_CACHE_CONTROL },
  })
}
