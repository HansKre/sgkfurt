import { createFileRoute } from '@tanstack/react-router'
import { publicEnv } from '~/env'
import { buildCalendar } from '~/lib/calendar'
import { sanityClient } from '~/sanity/client'
import { ALL_EVENTS_QUERY } from '~/sanity/queries'
import { PUBLIC_CACHE_CONTROL } from '~/server/cache'

export const Route = createFileRoute('/termine.ics')({
  server: {
    handlers: {
      GET: async () => {
        const events = await sanityClient.fetch(ALL_EVENTS_QUERY)
        const body = buildCalendar(events, publicEnv.VITE_SITE_URL)
        return new Response(body, {
          headers: {
            'Content-Type': 'text/calendar; charset=utf-8',
            'Content-Disposition': 'inline; filename="sgk-termine.ics"',
            'Cache-Control': PUBLIC_CACHE_CONTROL,
          },
        })
      },
    },
  },
})
