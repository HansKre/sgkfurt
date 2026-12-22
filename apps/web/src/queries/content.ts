import { queryOptions } from '@tanstack/react-query'
import {
  type PageKey,
  fetchAllEvents,
  fetchBoardMembers,
  fetchBoats,
  fetchDownloads,
  fetchGalleryDetail,
  fetchGalleryList,
  fetchNewsDetail,
  fetchNewsList,
  fetchPage,
  fetchRegattaDetail,
  fetchRegattaList,
  fetchSiteSettings,
  fetchUpcomingEvents,
} from '~/server/content'

export const siteSettingsQuery = () =>
  queryOptions({
    queryKey: ['siteSettings'],
    queryFn: () => fetchSiteSettings(),
    staleTime: 5 * 60_000,
  })

export const newsListQuery = (page: number) =>
  queryOptions({
    queryKey: ['news', 'list', page],
    queryFn: () => fetchNewsList({ data: { page } }),
  })

export const newsDetailQuery = (slug: string) =>
  queryOptions({
    queryKey: ['news', 'detail', slug],
    queryFn: () => fetchNewsDetail({ data: { slug } }),
  })

export const upcomingEventsQuery = (limit: number) =>
  queryOptions({
    queryKey: ['events', 'upcoming', limit],
    queryFn: () => fetchUpcomingEvents({ data: { limit } }),
  })

export const allEventsQuery = () =>
  queryOptions({
    queryKey: ['events', 'all'],
    queryFn: () => fetchAllEvents(),
  })

export const regattaListQuery = () =>
  queryOptions({
    queryKey: ['regattas', 'list'],
    queryFn: () => fetchRegattaList(),
  })

export const regattaDetailQuery = (slug: string) =>
  queryOptions({
    queryKey: ['regattas', 'detail', slug],
    queryFn: () => fetchRegattaDetail({ data: { slug } }),
  })

export const galleryListQuery = () =>
  queryOptions({
    queryKey: ['galleries', 'list'],
    queryFn: () => fetchGalleryList(),
  })

export const galleryDetailQuery = (slug: string) =>
  queryOptions({
    queryKey: ['galleries', 'detail', slug],
    queryFn: () => fetchGalleryDetail({ data: { slug } }),
  })

export const boardMembersQuery = () =>
  queryOptions({
    queryKey: ['boardMembers'],
    queryFn: () => fetchBoardMembers(),
  })

export const boatsQuery = () =>
  queryOptions({
    queryKey: ['boats'],
    queryFn: () => fetchBoats(),
  })

export const downloadsQuery = (category: 'anleitung' | 'jugend' | 'verein' | null) =>
  queryOptions({
    queryKey: ['downloads', category],
    queryFn: () => fetchDownloads({ data: { category } }),
  })

export const pageQuery = (key: PageKey) =>
  queryOptions({
    queryKey: ['page', key],
    queryFn: () => fetchPage({ data: { key } }),
  })
