import type { QueryParams } from '@sanity/client'
import { publicEnv } from '~/env'
import { sanityClient, sanityFreshClient } from './client'
import { fixtureFetch } from './fixtures'

type QueryKey = keyof SanityQueries

type FetchOptions = {
  /** Umgeht das Sanity-CDN für immer aktuelle Ergebnisse (z. B. Dokument-Proxy). */
  fresh?: boolean
}

/**
 * Ohne konfiguriertes Sanity-Projekt (lokale Entwicklung, E2E-Tests) liefert die Seite
 * Beispielinhalte aus `fixtures.ts`.
 */
export const usesFixtures = () =>
  publicEnv.VITE_SANITY_PROJECT_ID === 'placeholder' || process.env.SANITY_FIXTURES === 'true'

export function sanityFetch<Q extends QueryKey>(
  query: Q,
  params: QueryParams = {},
  options?: FetchOptions,
): Promise<SanityQueries[Q]> {
  if (usesFixtures()) {
    return Promise.resolve(fixtureFetch(query, params))
  }
  const client = options?.fresh ? sanityFreshClient : sanityClient
  return client.fetch<SanityQueries[Q]>(query, params)
}
