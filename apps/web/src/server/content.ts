import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { sanityClient } from '~/sanity/client'
import {
  ALL_EVENTS_QUERY,
  BOARD_MEMBERS_QUERY,
  BOATS_QUERY,
  DOWNLOADS_QUERY,
  GALLERY_DETAIL_QUERY,
  GALLERY_LIST_QUERY,
  NEWS_COUNT_QUERY,
  NEWS_DETAIL_QUERY,
  NEWS_LIST_QUERY,
  PAGE_QUERY,
  REGATTA_DETAIL_QUERY,
  REGATTA_LIST_QUERY,
  SITE_SETTINGS_QUERY,
  UPCOMING_EVENTS_QUERY,
} from '~/sanity/queries'
import { setPublicCache } from './cache'

const slugInput = z.object({ slug: z.string().min(1).max(200) })

export const fetchSiteSettings = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityClient.fetch(SITE_SETTINGS_QUERY)
})

export const NEWS_PAGE_SIZE = 12

export const fetchNewsList = createServerFn({ method: 'GET' })
  .validator(z.object({ page: z.number().int().min(1).max(500) }))
  .handler(async ({ data }) => {
    setPublicCache()
    const start = (data.page - 1) * NEWS_PAGE_SIZE
    const [items, total] = await Promise.all([
      sanityClient.fetch(NEWS_LIST_QUERY, { start, end: start + NEWS_PAGE_SIZE }),
      sanityClient.fetch(NEWS_COUNT_QUERY),
    ])
    return { items, total, pageCount: Math.max(1, Math.ceil(total / NEWS_PAGE_SIZE)) }
  })

export const fetchNewsDetail = createServerFn({ method: 'GET' })
  .validator(slugInput)
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityClient.fetch(NEWS_DETAIL_QUERY, { slug: data.slug })
  })

export const fetchUpcomingEvents = createServerFn({ method: 'GET' })
  .validator(z.object({ limit: z.number().int().min(1).max(200) }))
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityClient.fetch(UPCOMING_EVENTS_QUERY, {
      now: new Date().toISOString(),
      limit: data.limit,
    })
  })

export const fetchAllEvents = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityClient.fetch(ALL_EVENTS_QUERY)
})

export const fetchRegattaList = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityClient.fetch(REGATTA_LIST_QUERY)
})

export const fetchRegattaDetail = createServerFn({ method: 'GET' })
  .validator(slugInput)
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityClient.fetch(REGATTA_DETAIL_QUERY, { slug: data.slug })
  })

export const fetchGalleryList = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityClient.fetch(GALLERY_LIST_QUERY)
})

export const fetchGalleryDetail = createServerFn({ method: 'GET' })
  .validator(slugInput)
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityClient.fetch(GALLERY_DETAIL_QUERY, { slug: data.slug })
  })

export const fetchBoardMembers = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityClient.fetch(BOARD_MEMBERS_QUERY)
})

export const fetchBoats = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityClient.fetch(BOATS_QUERY)
})

const downloadCategory = z.enum(['anleitung', 'jugend', 'verein']).nullable()

export const fetchDownloads = createServerFn({ method: 'GET' })
  .validator(z.object({ category: downloadCategory }))
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityClient.fetch(DOWNLOADS_QUERY, { category: data.category })
  })

export const PAGE_KEYS = [
  'verein',
  'jugend',
  'ferienprogramm',
  'spenden',
  'impressum',
  'datenschutz',
] as const

export type PageKey = (typeof PAGE_KEYS)[number]

export const fetchPage = createServerFn({ method: 'GET' })
  .validator(z.object({ key: z.enum(PAGE_KEYS) }))
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityClient.fetch(PAGE_QUERY, { key: data.key })
  })
