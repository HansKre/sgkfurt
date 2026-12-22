import { mainContent, textLines } from '../html.ts'

export type LegacyBoat = { name: string; nickname: string | null; count: number; order: number }

/** Liste „- 420er (2 Stück)“ bzw. „- Youngster (die Tigerente)“ unter „Vereinsboote“. */
export function parseBoats(html: string): LegacyBoat[] {
  const lines = textLines(mainContent(html))
  const start = lines.findIndex((line) => /Vereinsboote/i.test(line))
  if (start < 0) return []
  const boats: LegacyBoat[] = []
  for (const line of lines.slice(start + 1)) {
    if (!line.startsWith('-')) {
      if (boats.length > 0) break
      continue
    }
    const text = line.replace(/^-\s*/, '')
    const extra = /\(([^)]+)\)/.exec(text)?.[1] ?? null
    const count = Number(/(\d+)\s*Stück/i.exec(extra ?? '')?.[1] ?? 1)
    const nickname = extra && !/Stück/i.test(extra) ? extra.replace(/^die\s+/i, '') : null
    boats.push({
      name: text.replace(/\(.*\)/, '').trim(),
      nickname: nickname ? nickname.charAt(0).toUpperCase() + nickname.slice(1) : null,
      count,
      order: (boats.length + 1) * 10,
    })
  }
  return boats
}
