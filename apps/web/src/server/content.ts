import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod/mini'
import { berlinDateKey } from '~/lib/berlinTime'
import { upcomingOccurrences } from '~/lib/recurrence'
import { sanityFetch } from '~/sanity/fetch'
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

const slugInput = z.object({ slug: z.string().check(z.minLength(1), z.maxLength(200)) })

export const fetchSiteSettings = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityFetch(SITE_SETTINGS_QUERY)
})

export const NEWS_PAGE_SIZE = 12

export const fetchNewsList = createServerFn({ method: 'GET' })
  .validator(z.object({ page: z.int().check(z.minimum(1), z.maximum(500)) }))
  .handler(async ({ data }) => {
    setPublicCache()
    const start = (data.page - 1) * NEWS_PAGE_SIZE
    const [items, total] = await Promise.all([
      sanityFetch(NEWS_LIST_QUERY, { start, end: start + NEWS_PAGE_SIZE }),
      sanityFetch(NEWS_COUNT_QUERY),
    ])
    return { items, total, pageCount: Math.max(1, Math.ceil(total / NEWS_PAGE_SIZE)) }
  })

export const fetchNewsDetail = createServerFn({ method: 'GET' })
  .validator(slugInput)
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityFetch(NEWS_DETAIL_QUERY, { slug: data.slug })
  })

export const fetchUpcomingEvents = createServerFn({ method: 'GET' })
  .validator(z.object({ limit: z.int().check(z.minimum(1), z.maximum(200)) }))
  .handler(async ({ data }) => {
    setPublicCache()
    const now = new Date()
    const events = await sanityFetch(UPCOMING_EVENTS_QUERY, {
      now: now.toISOString(),
      today: berlinDateKey(now),
    })
    return upcomingOccurrences(events, now, data.limit)
  })

export const fetchAllEvents = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityFetch(ALL_EVENTS_QUERY)
})

export const fetchRegattaList = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityFetch(REGATTA_LIST_QUERY)
})

export const fetchRegattaDetail = createServerFn({ method: 'GET' })
  .validator(slugInput)
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityFetch(REGATTA_DETAIL_QUERY, { slug: data.slug })
  })

export const fetchGalleryList = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityFetch(GALLERY_LIST_QUERY)
})

export const fetchGalleryDetail = createServerFn({ method: 'GET' })
  .validator(slugInput)
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityFetch(GALLERY_DETAIL_QUERY, { slug: data.slug })
  })

export const fetchBoardMembers = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityFetch(BOARD_MEMBERS_QUERY)
})

export const fetchBoats = createServerFn({ method: 'GET' }).handler(async () => {
  setPublicCache()
  return sanityFetch(BOATS_QUERY)
})

const downloadCategory = z.nullable(z.enum(['vereinsboote', 'jugend']))

export const fetchDownloads = createServerFn({ method: 'GET' })
  .validator(z.object({ category: downloadCategory }))
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityFetch(DOWNLOADS_QUERY, { category: data.category })
  })

export const PAGE_KEYS = [
  'verein',
  'vereinsboote',
  'jugend',
  'spenden',
  'kalender',
  'impressum',
  'datenschutz',
] as const

export type PageKey = (typeof PAGE_KEYS)[number]

export const fetchPage = createServerFn({ method: 'GET' })
  .validator(z.object({ key: z.enum(PAGE_KEYS) }))
  .handler(async ({ data }) => {
    setPublicCache()
    return sanityFetch(PAGE_QUERY, { key: data.key })
  })
