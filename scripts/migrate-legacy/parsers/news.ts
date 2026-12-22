import { type Block } from '../types.ts'
import { type LinkMapper, htmlToBlocks } from '../blocks.ts'
import { findGermanDateLoose, toIsoDate } from '../dates.ts'
import { collapseWhitespace, mainContent, slugify, stripTags } from '../html.ts'

export type LegacyNews = {
  title: string
  slug: string
  publishedAt: string
  excerpt: string
  body: Block[]
}

function titleFor(text: string, year: number | null): string {
  const suffix = year ? ` ${year}` : ''
  const lower = text.toLowerCase()
  if (lower.includes('absegel')) return `Absegeln${suffix}`
  if (lower.includes('ansegel')) return `Ansegeln${suffix}`
  if (lower.includes('jahreshauptversammlung')) return `Jahreshauptversammlung${suffix}`
  if (lower.includes('schnuppersegeln')) return `Schnuppersegeln${suffix}`
  const words = collapseWhitespace(text).split(' ').slice(0, 8).join(' ')
  const title = words.length < collapseWhitespace(text).length ? `${words} …` : words
  return title.charAt(0).toUpperCase() + title.slice(1)
}

function excerptFor(text: string): string {
  const clean = collapseWhitespace(text)
  if (clean.length <= 200) return clean
  const cut = clean.slice(0, 199)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

const DAY_MS = 24 * 60 * 60 * 1000

/** Datum aus dem Text; ohne Jahr das jüngste Jahr, das nicht nach `before` liegt. */
function dateFor(text: string, before: Date): Date {
  const found = findGermanDateLoose(text, before.getUTCFullYear())
  if (!found) return new Date(before.getTime() - DAY_MS)
  const date = new Date(`${toIsoDate(found)}T12:00:00Z`)
  if (date > before && !/\d{4}/.test(text.slice(0, 200)))
    date.setUTCFullYear(date.getUTCFullYear() - 1)
  return date
}

/**
 * Die Startseite ist eine undatierte Folge von Absätzen (neueste oben). Jeder inhaltliche Absatz
 * wird eine Neuigkeit; das Datum stammt aus dem Text, aus `knownDates` (Titel → Datum, z. B.
 * Regatten) oder wird absteigend geschätzt.
 */
export function parseNews(
  html: string,
  mapLink: LinkMapper,
  crawlDate: Date,
  knownDates: ReadonlyMap<string, string> = new Map(),
): LegacyNews[] {
  const paragraphs = mainContent(html)
    .split(/<\/?p[^>]*>/i)
    .map((segment) => segment.trim())
    .filter((segment) => {
      const text = collapseWhitespace(stripTags(segment))
      return (
        text.length > 40 && !/^Hallo Segler/i.test(text) && !/QR-Code|Terminkalender/i.test(text)
      )
    })

  const seenSlugs = new Set<string>()
  let cursor = crawlDate
  return paragraphs.map((segment) => {
    const text = collapseWhitespace(stripTags(segment))
    const estimated = dateFor(text, cursor)
    cursor = estimated
    const title = titleFor(text, estimated.getUTCFullYear())
    const known = knownDates.get(title)
    const date = known ? new Date(`${known}T12:00:00Z`) : estimated
    let slug = slugify(title)
    while (seenSlugs.has(slug)) slug = `${slug}-${seenSlugs.size}`
    seenSlugs.add(slug)
    return {
      title,
      slug,
      publishedAt: date.toISOString(),
      excerpt: excerptFor(text),
      body: htmlToBlocks(segment, mapLink),
    }
  })
}
