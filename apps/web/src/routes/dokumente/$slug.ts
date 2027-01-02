import { createFileRoute } from '@tanstack/react-router'
import { publicEnv } from '~/env'
import { sanityFetch } from '~/sanity/fetch'
import { MEMBER_DOCUMENT_BY_SLUG_QUERY } from '~/sanity/queries'
import { handleMemberDocumentRequest } from '~/server/memberDocumentHandler'

function createDeps() {
  return {
    projectId: publicEnv.VITE_SANITY_PROJECT_ID,
    dataset: publicEnv.VITE_SANITY_DATASET,
    fetchDocument: (slug: string) =>
      sanityFetch(MEMBER_DOCUMENT_BY_SLUG_QUERY, { slug }, { fresh: true }),
    fetchFile: (url: string) => fetch(url, { signal: AbortSignal.timeout(15_000) }),
    log: (message: string, error?: unknown) => {
      console.error(message, error)
    },
  }
}

export const Route = createFileRoute('/dokumente/$slug')({
  server: {
    handlers: {
      GET: ({ params }) => handleMemberDocumentRequest(params.slug, 'GET', createDeps()),
      HEAD: ({ params }) => handleMemberDocumentRequest(params.slug, 'HEAD', createDeps()),
    },
  },
})
