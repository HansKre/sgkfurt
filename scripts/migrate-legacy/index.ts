/**
 * Migriert die alte Website (www.sgkfurt.de) nach Sanity.
 *
 *   pnpm --filter scripts migrate [--source <gespiegelter Ordner>] [--out <Ordner>]
 *
 * Erzeugt `legacy.ndjson` für `sanity dataset import` und `_redirects` für die
 * Galerie-Ordner. Bilder und PDFs lädt die Sanity CLI beim Import lokal von der alten Seite
 * herunter und zu Sanity hoch.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { resetKeys } from './blocks.ts'
import { correctDocument } from './corrections.ts'
import {
  boardMemberDocument,
  boatDocument,
  downloadDocument,
  eventDocument,
  galleryDocument,
  newsDocument,
  pageDocument,
  regattaDocument,
  siteSettingsDocument,
} from './documents.ts'
import { anchors, mainContent } from './html.ts'
import { createLinkMapper } from './links.ts'
import { parseBoard } from './parsers/board.ts'
import { parseBoats } from './parsers/boats.ts'
import { parseDownloads } from './parsers/downloads.ts'
import { parseEvents } from './parsers/events.ts'
import {
  ensureUniqueSlugs,
  findGalleryFolders,
  parseGallery,
  parseGalleryLabels,
  type LegacyGallery,
} from './parsers/galleries.ts'
import { parseNews } from './parsers/news.ts'
import {
  clubPageBody,
  donationPageBody,
  holidayPageBody,
  imprintPageBody,
  parseDonationAccount,
  youthPageBody,
} from './parsers/pages.ts'
import { parseRegattas } from './parsers/regattas.ts'
import { privacyDraft } from './privacyDraft.ts'
import { createSource } from './source.ts'
import type { SanityDocument } from './types.ts'

const { values } = parseArgs({
  options: {
    source: { type: 'string' },
    out: { type: 'string', default: resolve(import.meta.dirname, '../../migration-output') },
  },
})

const source = createSource(values.source ?? null)
const outDir = values.out
resetKeys()

const pageNames = [
  'index',
  'verein',
  'vorstand',
  'beitraege',
  'events',
  'regatta',
  'kindersegeln',
  'ferienprogramm',
  'anleitungen',
  'spenden',
  'impressum',
  'bilder',
] as const
const pages = Object.fromEntries(
  await Promise.all(
    pageNames.map(async (name) => [name, await source.page(`${name}.html`)] as const),
  ),
) as Record<(typeof pageNames)[number], string>

// Galerien zuerst: ihre Slugs werden für Links und Regatta-Verweise gebraucht.
const folders = findGalleryFolders([pages.bilder, pages.index, pages.regatta])
const labels = parseGalleryLabels(pages.bilder)
const parsedGalleries: LegacyGallery[] = []
for (const folder of folders) {
  try {
    const html = await source.page(`${folder}/index.html`)
    const gallery = parseGallery(folder, html, source.baseUrl, labels.get(folder))
    if (gallery && gallery.imageUrls.length > 0) parsedGalleries.push(gallery)
  } catch (error) {
    console.warn(`Galerie ${folder} übersprungen:`, error instanceof Error ? error.message : error)
  }
}
const galleries = ensureUniqueSlugs(parsedGalleries)
const gallerySlugByFolder = new Map(galleries.map((gallery) => [gallery.folder, gallery.slug]))
const gallerySlugs = new Set(galleries.map((gallery) => gallery.slug))
const mapLink = createLinkMapper(source.baseUrl, gallerySlugByFolder)

const externalLinks = anchors(mainContent(pages.verein))
  .filter((anchor) => /^https?:/.test(anchor.href) && !anchor.href.includes('sgkfurt.de'))
  .map((anchor) => ({ label: anchor.text, url: anchor.href }))

const regattas = parseRegattas(pages.regatta)
const regattaDates = new Map(regattas.map((regatta) => [regatta.title, regatta.date]))
const news = parseNews(pages.index, mapLink, new Date(), regattaDates)
// Regatta-Berichte nennen den Jugendpokal-Sieger; Titel wie „Absegeln 2025“ = Regatta-Titel.
const youthTrophies = new Map(news.map((item) => [item.title, item.youthTrophy]))

const rawDocuments: SanityDocument[] = [
  siteSettingsDocument(parseDonationAccount(pages.spenden), externalLinks),
  ...parseBoard(pages.vorstand).map(boardMemberDocument),
  ...parseBoats(pages.verein).map(boatDocument),
  ...galleries.map(galleryDocument),
  ...regattas.map((regatta) =>
    regattaDocument(regatta, gallerySlugs, youthTrophies.get(regatta.title) ?? null),
  ),
  ...news.map(newsDocument),
  ...parseEvents(pages.events).map(eventDocument),
  ...parseDownloads([
    { html: pages.anleitungen, url: `${source.baseUrl}/anleitungen.html` },
    { html: pages.index, url: `${source.baseUrl}/index.html` },
  ]).map(downloadDocument),
  pageDocument({
    key: 'verein',
    title: 'Verein & Revier',
    intro: 'Die Segler-Gemeinschaft Kirchentellinsfurt wurde 1969 gegründet.',
    body: clubPageBody(pages.verein, mapLink),
  }),
  pageDocument({
    key: 'jugend',
    title: 'Jugend & Kindersegeln',
    intro: 'Kindersegeln jeden Freitag ab 15:30 Uhr während der Saison (außer in den Schulferien).',
    body: youthPageBody(pages.kindersegeln, mapLink, source.baseUrl),
  }),
  pageDocument({
    key: 'ferienprogramm',
    title: 'Ferienprogramm',
    body: holidayPageBody(pages.ferienprogramm, mapLink),
  }),
  pageDocument({
    key: 'spenden',
    title: 'Spenden',
    body: donationPageBody(pages.spenden, mapLink),
  }),
  pageDocument({
    key: 'impressum',
    title: 'Impressum',
    body: imprintPageBody(pages.impressum, mapLink),
  }),
  pageDocument({ key: 'datenschutz', title: 'Datenschutzerklärung', body: privacyDraft() }),
]
const documents = rawDocuments.map(correctDocument)

const redirects = galleries
  .flatMap((gallery) => [
    `/${gallery.folder}/*  /galerie/${gallery.slug}  301!`,
    `/${gallery.folder}  /galerie/${gallery.slug}  301!`,
  ])
  .join('\n')

await mkdir(outDir, { recursive: true })
await writeFile(
  join(outDir, 'legacy.ndjson'),
  documents.map((doc) => JSON.stringify(doc)).join('\n') + '\n',
)
await writeFile(
  join(outDir, '_redirects'),
  `# Generiert von scripts/migrate-legacy – Galerie-Ordner der alten Seite\n${redirects}\n`,
)

const count = (type: string) => documents.filter((doc) => doc._type === type).length
const imageCount = galleries.reduce((sum, gallery) => sum + gallery.imageUrls.length, 0)
console.log(`Geschrieben nach ${outDir}:`)
for (const type of [
  'news',
  'event',
  'regatta',
  'gallery',
  'boardMember',
  'boat',
  'download',
  'page',
]) {
  console.log(`  ${type.padEnd(12)} ${count(type)}`)
}
console.log(`  Bilder       ${imageCount}`)
