import { absoluteUrl } from './seo'
import { SITE_DESCRIPTION, SITE_NAME } from './site'

export type JsonLd = Record<string, unknown>

/** Serialisiert JSON-LD sicher für ein <script>-Tag (verhindert </script>-Ausbruch). */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

export function organizationJsonLd(siteUrl: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    alternateName: 'SGK',
    description: SITE_DESCRIPTION,
    url: siteUrl,
    logo: absoluteUrl(siteUrl, '/logo.png'),
    sport: 'Segeln',
    foundingDate: '1969',
    email: 'vorstand@sgkfurt.de',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kirchentellinsfurt',
      addressRegion: 'Baden-Württemberg',
      addressCountry: 'DE',
    },
    memberOf: [
      { '@type': 'Organization', name: 'Deutscher Segler-Verband' },
      { '@type': 'Organization', name: 'Württembergischer Landessportbund' },
    ],
  }
}

type BreadcrumbItem = { name: string; path: string }

export function breadcrumbJsonLd(siteUrl: string, items: BreadcrumbItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  }
}

type ArticleInput = {
  title: string
  description: string
  path: string
  publishedAt: string
  image?: string | null
}

export function articleJsonLd(siteUrl: string, input: ArticleInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    datePublished: input.publishedAt,
    mainEntityOfPage: absoluteUrl(siteUrl, input.path),
    ...(input.image ? { image: [input.image] } : {}),
    publisher: { '@id': `${siteUrl}/#organization` },
    author: { '@id': `${siteUrl}/#organization` },
  }
}

type EventInput = {
  title: string
  start: string
  end?: string | null
  location?: string | null
  description?: string | null
  path: string
}

export function eventJsonLd(siteUrl: string, input: EventInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: input.title,
    startDate: input.start,
    ...(input.end ? { endDate: input.end } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    url: absoluteUrl(siteUrl, input.path),
    ...(input.description ? { description: input.description } : {}),
    location: {
      '@type': 'Place',
      name: input.location ?? 'Baggersee Kirchentellinsfurt',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kirchentellinsfurt',
        addressCountry: 'DE',
      },
    },
    organizer: { '@id': `${siteUrl}/#organization` },
  }
}

type GalleryInput = {
  title: string
  path: string
  images: string[]
  date?: string | null
}

export function imageGalleryJsonLd(siteUrl: string, input: GalleryInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: input.title,
    url: absoluteUrl(siteUrl, input.path),
    ...(input.date ? { datePublished: input.date } : {}),
    image: input.images,
  }
}
