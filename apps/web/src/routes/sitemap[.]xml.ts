import { createFileRoute } from '@tanstack/react-router'
import { publicEnv } from '~/env'
import { STATIC_PATHS, buildSitemap } from '~/lib/sitemap'
import { sanityFetch } from '~/sanity/fetch'
import { SITEMAP_QUERY } from '~/sanity/queries'
import { PUBLIC_CACHE_CONTROL } from '~/server/cache'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const data = await sanityFetch(SITEMAP_QUERY)
        const xml = buildSitemap(publicEnv.VITE_SITE_URL, [
          ...STATIC_PATHS,
          ...data.news.map((item) => ({
            path: `/neuigkeiten/${item.slug}`,
            lastModified: item._updatedAt,
            priority: 0.6,
          })),
          ...data.regattas.map((item) => ({
            path: `/regatten/${item.slug}`,
            lastModified: item._updatedAt,
            priority: 0.6,
          })),
          ...data.galleries.map((item) => ({
            path: `/galerie/${item.slug}`,
            lastModified: item._updatedAt,
            priority: 0.5,
          })),
        ])
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': PUBLIC_CACHE_CONTROL,
          },
        })
      },
    },
  },
})
