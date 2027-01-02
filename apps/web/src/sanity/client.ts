import { createClient } from '@sanity/client'
import { publicEnv } from '~/env'

const API_VERSION = '2026-12-01'

/**
 * Lesender Client für das öffentliche Dataset. Wird nur in Server-Funktionen benutzt,
 * damit der Browser nie direkt mit der Sanity-API spricht (einfachere CSP, gemeinsamer Cache).
 */
export const sanityClient = createClient({
  projectId: publicEnv.VITE_SANITY_PROJECT_ID,
  dataset: publicEnv.VITE_SANITY_DATASET,
  apiVersion: API_VERSION,
  useCdn: true,
  perspective: 'published',
})

/** Direktabfrage ohne Edge-CDN, damit aktualisierte Mitgliedsdokumente sofort gelten. */
export const sanityFreshClient = sanityClient.withConfig({ useCdn: false })
