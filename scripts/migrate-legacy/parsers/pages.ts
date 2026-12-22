import { type LinkMapper, htmlToBlocks } from '../blocks.ts'
import { mainContent } from '../html.ts'
import type { Block } from '../types.ts'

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

export function youthPageBody(html: string, mapLink: LinkMapper): Block[] {
  return htmlToBlocks(slice(html), mapLink)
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
