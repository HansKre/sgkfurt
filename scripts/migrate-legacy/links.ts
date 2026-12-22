/** Bildet Links der alten Seite auf die neuen Routen ab. */
const PAGE_MAP: Record<string, string> = {
  'index.html': '/',
  'verein.html': '/verein',
  'vorstand.html': '/verein/vorstand',
  'beitraege.html': '/mitmachen',
  'kontakt.html': '/mitmachen',
  'events.html': '/termine',
  'regatta.html': '/regatten',
  'kindersegeln.html': '/jugend',
  'ferienprogramm.html': '/jugend#ferienprogramm',
  'anleitungen.html': '/anleitungen',
  'spenden.html': '/spenden',
  'impressum.html': '/impressum',
  'bilder.html': '/galerie',
}

export function createLinkMapper(baseUrl: string, gallerySlugs: Map<string, string>) {
  return function mapLink(rawHref: string): string {
    const href = rawHref.trim().replace(/["']+$/, '')
    if (/^(mailto|tel):/i.test(href)) return href
    if (/^https?:\/\//i.test(href) && !href.includes('sgkfurt.de')) return href

    const path = href.replace(/^https?:\/\/(www\.)?sgkfurt\.de\/?/i, '').replace(/^\.?\//, '')
    const page = PAGE_MAP[path.toLowerCase()]
    if (page) return page

    const folder = /^(Bilder_[\w.]+?)(?:\/.*)?$/.exec(path)?.[1]
    if (folder) {
      const slug = gallerySlugs.get(folder)
      return slug ? `/galerie/${slug}` : '/galerie'
    }
    if (/\.pdf$/i.test(path)) {
      return /schnupper/i.test(path) ? '/jugend' : '/anleitungen'
    }
    return new URL(path, `${baseUrl}/`).toString()
  }
}
