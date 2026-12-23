import { createFileRoute } from '@tanstack/react-router'
import { redirectToDownload } from '~/server/legacyPdf'

export const Route = createFileRoute('/Aufbauanleitung_TigerEnte.pdf')({
  server: {
    handlers: {
      GET: () =>
        redirectToDownload('legacy-download-aufbauanleitung-youngster-tigerente', '/anleitungen'),
    },
  },
})
