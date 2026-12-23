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
  /** Sieger des Jugendpokals, falls der Text ihn nennt. */
  youthTrophy: string | null
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

function titleFor(text: string, year: number | null): string {
  const suffix = year ? ` ${year}` : ''
  const lower = text.toLowerCase()
  if (lower.includes('absegel')) return `Absegeln${suffix}`
  if (lower.includes('ansegel')) return `Ansegeln${suffix}`
  if (lower.includes('jahreshauptversammlung')) return `Jahreshauptversammlung${suffix}`
  if (lower.includes('schnuppersegeln')) return `Schnuppersegeln${suffix}`
  // Sonst der erste Satzteil, z. B. „Wir wünschen … alles Gute“.
  const clause = collapseWhitespace(text).split(/[,.!?:]\s/)[0] ?? text
  const words = clause.split(' ')
  return capitalize(words.length > 12 ? words.slice(0, 12).join(' ') : clause)
}

/** Ganze Sätze bis 200 Zeichen; nur ein einzelner, zu langer Satz wird gekürzt. */
export function excerptFor(text: string): string {
  const clean = capitalize(collapseWhitespace(text).replace(/\s+([,.])/g, '$1'))
  // Satzende: Punkt nach einem Wort (nicht „12. Oktober“, „1. Vorstand“), dann Großbuchstabe.
  const sentences = clean.split(/(?<=[^\d\s][.!?])\s+(?=[A-ZÄÖÜ])/)
  let excerpt = ''
  for (const sentence of sentences) {
    const next = `${excerpt} ${sentence}`.trim()
    if (next.length > 200) break
    excerpt = next
  }
  if (excerpt) return excerpt
  const cut = clean.slice(0, 199)
  return `${cut.slice(0, cut.lastIndexOf(' '))} …`
}

const YOUTH_TROPHY =
  /Jugendpokal\s+(?:ging an|konnte(?: sich)?|erhielt)\s+([A-ZÄÖÜ][\wäöüß]+ [A-ZÄÖÜ][\wäöüß]+)/

export function youthTrophyFor(text: string): string | null {
  return YOUTH_TROPHY.exec(collapseWhitespace(text))?.[1] ?? null
}

/** Großschreibung am Anfang: Die Absätze folgten auf die Anrede „Hallo Segler,“. */
function capitalizeFirstSpan(blocks: Block[]): Block[] {
  const span = blocks[0]?.children[0]
  if (span) span.text = capitalize(span.text)
  return blocks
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
    // „Gesamtergebnis“ führt bei Regatta-Berichten direkt zur Ergebnisseite.
    const regattaPath = known ? `/regatten/${slugify(title)}` : null
    const mapNewsLink: LinkMapper = (href) => {
      const mapped = mapLink(href)
      return regattaPath && mapped === '/regatten' ? regattaPath : mapped
    }
    return {
      title,
      slug,
      publishedAt: date.toISOString(),
      excerpt: excerptFor(text),
      body: capitalizeFirstSpan(htmlToBlocks(segment, mapNewsLink)),
      youthTrophy: youthTrophyFor(text),
    }
  })
}
