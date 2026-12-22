import { createFileRoute } from '@tanstack/react-router'
import { publicEnv } from '~/env'
import { buildRobots } from '~/lib/sitemap'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () =>
        new Response(buildRobots(publicEnv.VITE_SITE_URL), {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=86400',
          },
        }),
    },
  },
})
