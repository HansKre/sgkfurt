import { DEFAULT_OG_IMAGE_PATH, SITE_DESCRIPTION, SITE_LOCALE, SITE_NAME } from './site'

export type SeoInput = {
  siteUrl: string
  path: string
  title?: string
  description?: string | null
  image?: string | null
  imageAlt?: string | null
  type?: 'website' | 'article'
  publishedTime?: string | null
  noindex?: boolean
}

type MetaTag =
  { title: string } | { name: string; content: string } | { property: string; content: string }

type LinkTag = { rel: string; href: string }

export type SeoHead = {
  meta: MetaTag[]
  links: LinkTag[]
}

const MAX_DESCRIPTION_LENGTH = 160

export function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).toString()
}

export function truncateDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= MAX_DESCRIPTION_LENGTH) return clean
  const cut = clean.slice(0, MAX_DESCRIPTION_LENGTH - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length)}…`
}

export function buildTitle(title?: string): string {
  return title ? `${title} | ${SITE_NAME}` : SITE_NAME
}

export function buildSeo(input: SeoInput): SeoHead {
  const title = buildTitle(input.title)
  const description = truncateDescription(input.description ?? SITE_DESCRIPTION)
  const url = absoluteUrl(input.siteUrl, input.path)
  const image = input.image ?? absoluteUrl(input.siteUrl, DEFAULT_OG_IMAGE_PATH)
  const type = input.type ?? 'website'

  const meta: MetaTag[] = [
    { title },
    { name: 'description', content: description },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: SITE_LOCALE },
    { property: 'og:type', content: type },
    { property: 'og:title', content: input.title ?? SITE_NAME },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: input.title ?? SITE_NAME },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ]

  if (input.imageAlt) {
    meta.push({ property: 'og:image:alt', content: input.imageAlt })
  }
  if (input.type === 'article' && input.publishedTime) {
    meta.push({ property: 'article:published_time', content: input.publishedTime })
  }
  if (input.noindex) {
    meta.push({ name: 'robots', content: 'noindex, nofollow' })
  }

  return {
    meta,
    links: [{ rel: 'canonical', href: url }],
  }
}
