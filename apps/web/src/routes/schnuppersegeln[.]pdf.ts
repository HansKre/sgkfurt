import { createFileRoute } from '@tanstack/react-router'
import { redirectToDownload } from '~/server/legacyPdf'

export const Route = createFileRoute('/schnuppersegeln.pdf')({
  server: {
    handlers: {
      GET: () => redirectToDownload('legacy-download-flyer-schnuppersegeln', '/jugend'),
    },
  },
})
