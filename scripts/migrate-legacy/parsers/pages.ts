import { type LinkMapper, htmlToBlocks, htmlToContent } from '../blocks.ts'
import { mainContent } from '../html.ts'
import type { Block, ContentItem } from '../types.ts'

/** Inhalt zwischen optionalem Start- und Endmarker (Text im HTML). */
function slice(html: string, from?: RegExp, until?: RegExp): string {
  const content = mainContent(html)
  const start = from ? Math.max(0, content.search(from)) : 0
  const rest = content.slice(start)
  const end = until ? rest.search(until) : -1
  return end >= 0 ? rest.slice(0, end) : rest
}

export function clubPageBody(html: string, mapLink: LinkMapper): Block[] {
  return htmlToBlocks(slice(html, undefined, /Vereinsboote/i), mapLink)
}

/** Alternativtexte der Fotos auf kindersegeln.html (nach Dateiname). */
const YOUTH_IMAGE_ALTS: Record<string, string> = {
  'image001.jpg': 'Kind in Schwimmweste vor aufgeriggten Optimisten am Ufer des Baggersees',
  'image002.jpg': 'Kinder und Betreuer legen gemeinsam ein Optimisten-Segel auf dem Boden aus',
  'image003.jpg': 'Kinder sitzen im Kreis auf der Wiese und lernen mit einem Arbeitsblatt',
  'image004.jpg': 'Kinder paddeln in Optimisten ohne Segel um die Wette über den Baggersee',
}

export function youthPageBody(html: string, mapLink: LinkMapper, baseUrl: string): ContentItem[] {
  return htmlToContent(slice(html), mapLink, (src) => {
    const alt = YOUTH_IMAGE_ALTS[src.split('/').pop() ?? '']
    return alt ? { url: new URL(src, `${baseUrl}/`).toString(), alt } : null
  })
}

export function holidayPageBody(html: string, mapLink: LinkMapper): Block[] {
  return htmlToBlocks(slice(html), mapLink)
}

export function donationPageBody(html: string, mapLink: LinkMapper): Block[] {
  return htmlToBlocks(slice(html, undefined, /Kontoinhaber/i), mapLink).filter(
    (block) => !block.children.some((span) => /^Spendenkonto$/i.test(span.text.trim())),
  )
}

export function imprintPageBody(html: string, mapLink: LinkMapper): Block[] {
  return htmlToBlocks(slice(html, undefined, /Allgemeine Datenschutzerkl/i), mapLink).filter(
    (block) => !block.children.some((span) => /^Impressum$/i.test(span.text.trim())),
  )
}

export type DonationAccount = {
  holder: string | null
  iban: string | null
  bic: string | null
  bankName: string | null
}

export function parseDonationAccount(html: string): DonationAccount {
  const text = mainContent(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
  const pick = (pattern: RegExp) => pattern.exec(text)?.[1]?.trim() ?? null
  return {
    holder: pick(/Kontoinhaber:\s*(.+?)\s+IBAN/i),
    iban: pick(/IBAN:\s*([A-Z]{2}[\d ]{12,40}\d)/i)?.replace(/\s+/g, '') ?? null,
    bic: pick(/BIC:\s*([A-Z0-9]{8,11})/i),
    bankName: pick(/Bank:\s*(?:Bank\s+)?(.+?)\s+BIC/i),
  }
}
