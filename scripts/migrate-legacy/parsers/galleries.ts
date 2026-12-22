import { findGermanDate, toIsoDate } from '../dates.ts'
import { attribute, collapseWhitespace, mainContent, slugify, stripTags } from '../html.ts'

export type LegacyGallery = {
  folder: string
  title: string
  slug: string
  date: string
  imageUrls: string[]
}

const FOLDER_PATTERN = /Bilder_[\w.]+/g

/** Alle in den Seiten verlinkten Galerie-Ordner, z. B. `Bilder_12.10.2025`. */
export function findGalleryFolders(pages: string[]): string[] {
  const folders = new Set<string>()
  for (const html of pages) {
    for (const [folder] of html.matchAll(FOLDER_PATTERN)) folders.add(folder.replace(/\.$/, ''))
  }
  return [...folders].sort()
}

const KINDS = ['Absegeln', 'Ansegeln', 'Ferienprogramm'] as const

function galleryTitle(heading: string, year: number): string {
  const kind = KINDS.find((candidate) => heading.toLowerCase().includes(candidate.toLowerCase()))
  if (kind) return `${kind} ${year}`
  const cleaned = collapseWhitespace(heading.replace(/\d{1,2}[._]\d{1,2}[._]\d{4}/g, ''))
  return cleaned ? `${cleaned} ${year}` : `Bilder ${year}`
}

/** Beschriftungen der Übersicht `bilder.html`: Ordner → „Ferienprogramm 03.08.2015“. */
export function parseGalleryLabels(html: string): Map<string, string> {
  const labels = new Map<string, string>()
  for (const [, folder = '', inner = ''] of html.matchAll(
    /<a\b[^>]*href="?(Bilder_[\w.]+?)(?:\/index\.html)?"?[\s>][^>]*>?([\s\S]*?)<\/a>/gi,
  )) {
    labels.set(folder, collapseWhitespace(stripTags(inner)))
  }
  return labels
}

export function parseGallery(
  folder: string,
  html: string,
  baseUrl: string,
  label?: string,
): LegacyGallery | null {
  const date = findGermanDate(folder)
  if (!date) return null
  const content = mainContent(html)
  const heading =
    label ?? collapseWhitespace(stripTags(/<h3>([\s\S]*?)<\/h3>/i.exec(content)?.[1] ?? folder))
  const title = galleryTitle(heading, date.year)
  const imageUrls = [
    ...new Set(
      [...content.matchAll(/<a\b[^>]*>/gi)]
        .map(([tag]) => attribute(tag, 'href'))
        .filter((href): href is string => href !== null && /\.(jpe?g|png|gif)$/i.test(href)),
    ),
  ].map((href) => new URL(href, `${baseUrl}/${folder}/index.html`).toString())
  return { folder, title, slug: slugify(title), date: toIsoDate(date), imageUrls }
}

/** Gleichnamige Galerien (z. B. zwei „Bilder 2015“) erhalten das Datum im Slug. */
export function ensureUniqueSlugs(galleries: LegacyGallery[]): LegacyGallery[] {
  const counts = new Map<string, number>()
  for (const gallery of galleries) counts.set(gallery.slug, (counts.get(gallery.slug) ?? 0) + 1)
  return galleries.map((gallery) =>
    (counts.get(gallery.slug) ?? 0) > 1
      ? { ...gallery, slug: `${gallery.slug}-${gallery.date.slice(5)}` }
      : gallery,
  )
}
