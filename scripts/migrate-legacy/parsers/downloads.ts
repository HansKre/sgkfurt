import { anchors, mainContent } from '../html.ts'

export type LegacyDownload = {
  title: string
  url: string
  category: 'anleitung' | 'jugend' | 'verein'
}

function titleFromFile(file: string): string {
  const name = decodeURIComponent(file.split('/').at(-1) ?? file).replace(/\.pdf$/i, '')
  if (/laser/i.test(name)) return 'Aufbauanleitung Laser'
  if (/tiger/i.test(name)) return 'Aufbauanleitung Youngster (Tigerente)'
  if (/schnupper/i.test(name)) return 'Flyer Schnuppersegeln'
  return name.replace(/[_-]+/g, ' ')
}

/** Alle verlinkten PDFs der übergebenen Seiten. */
export function parseDownloads(pages: { html: string; url: string }[]): LegacyDownload[] {
  const byUrl = new Map<string, LegacyDownload>()
  for (const { html, url } of pages) {
    for (const anchor of anchors(mainContent(html))) {
      if (!/\.pdf$/i.test(anchor.href)) continue
      const absolute = new URL(anchor.href, url).toString()
      byUrl.set(absolute, {
        title: titleFromFile(anchor.href),
        url: absolute,
        category: /schnupper/i.test(anchor.href) ? 'jugend' : 'anleitung',
      })
    }
  }
  return [...byUrl.values()]
}
