import { mainContent, textLines } from '../html.ts'

export type LegacyBoardMember = {
  role: string
  name: string
  email: string | null
  phone: string | null
  order: number
}

const EMAIL = /[\p{L}\d.+-]+@[\w-]+\.[\w.]+/u

/** „1. Vorstand: Georg Denninger vorstand@sgkfurt.de“ (+ optionale Telefonzeile). */
export function parseBoard(html: string): LegacyBoardMember[] {
  const members: LegacyBoardMember[] = []
  for (const line of textLines(mainContent(html))) {
    const phone = /^Tel\.?\s*([\d\s/+-]{6,})/i.exec(line)
    const last = members.at(-1)
    if (phone && last) {
      last.phone = phone[1]?.trim() ?? null
      continue
    }
    const match = /^([^:]{3,40}):\s*(.+)$/.exec(line)
    if (!match) continue
    const rest = match[2] ?? ''
    const rawEmail = EMAIL.exec(rest)?.[0] ?? null
    const name = rest.replace(EMAIL, '').trim()
    if (!name || /home|verein/i.test(match[1] ?? '')) continue
    members.push({
      role: match[1]?.trim() ?? '',
      name,
      // „schriftführer@…“ ist keine gültige Adresse; Umlaute transliterieren.
      email: rawEmail ? rawEmail.replace(/ü/g, 'ue').replace(/ä/g, 'ae').replace(/ö/g, 'oe') : null,
      phone: null,
      order: (members.length + 1) * 10,
    })
  }
  return members
}
