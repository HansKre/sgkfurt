import { escapeHtml } from './escapeHtml'

export type SitemapEntry = {
  path: string
  lastModified?: string | null
  priority?: number
}

export const STATIC_PATHS: SitemapEntry[] = [
  { path: '/', priority: 1 },
  { path: '/neuigkeiten', priority: 0.8 },
  { path: '/termine', priority: 0.9 },
  { path: '/regatten', priority: 0.8 },
  { path: '/galerie', priority: 0.7 },
  { path: '/verein', priority: 0.7 },
  { path: '/verein/vorstand', priority: 0.5 },
  { path: '/jugend', priority: 0.8 },
  { path: '/mitmachen', priority: 0.8 },
  { path: '/anleitungen', priority: 0.4 },
  { path: '/spenden', priority: 0.4 },
  { path: '/impressum', priority: 0.1 },
  { path: '/datenschutz', priority: 0.1 },
]

export function buildSitemap(siteUrl: string, entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const loc = escapeHtml(new URL(entry.path, siteUrl).toString())
      const lastmod = entry.lastModified
        ? `<lastmod>${entry.lastModified.slice(0, 10)}</lastmod>`
        : ''
      const priority =
        entry.priority === undefined ? '' : `<priority>${entry.priority.toFixed(1)}</priority>`
      return `<url><loc>${loc}</loc>${lastmod}${priority}</url>`
    })
    .join('')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`
}

export function buildRobots(siteUrl: string): string {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /styleguide',
    '',
    `Sitemap: ${new URL('/sitemap.xml', siteUrl).toString()}`,
    '',
  ].join('\n')
}
