import type { QueryParams } from '@sanity/client'
import { publicEnv } from '~/env'
import { sanityClient } from './client'
import { fixtureFetch } from './fixtures'

type QueryKey = keyof SanityQueries

/**
 * Ohne konfiguriertes Sanity-Projekt (lokale Entwicklung, E2E-Tests) liefert die Seite
 * Beispielinhalte aus `fixtures.ts`.
 */
export const usesFixtures = () =>
  publicEnv.VITE_SANITY_PROJECT_ID === 'placeholder' || process.env.SANITY_FIXTURES === 'true'

export function sanityFetch<Q extends QueryKey>(
  query: Q,
  params: QueryParams = {},
): Promise<SanityQueries[Q]> {
  if (usesFixtures()) {
    return Promise.resolve(fixtureFetch(query, params))
  }
  return sanityClient.fetch<SanityQueries[Q]>(query, params)
}
