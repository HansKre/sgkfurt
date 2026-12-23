import { monthFromName, toIsoDate } from '../dates.ts'
import { collapseWhitespace, decodeEntities, mainContent, slugify } from '../html.ts'

export type LegacyResult = {
  place: number
  crew: string
  boatClass: string | null
  boatName: string | null
}

export type LegacyRegatta = {
  title: string
  slug: string
  date: string
  results: LegacyResult[]
  /** Sieger des Jugendpokals, falls in der Ergebnisliste vermerkt. */
  youthTrophy: string | null
}

/** Bootsklassen, die ohne Trennzeichen am Ende einer tab-getrennten Zeile stehen. */
const BOAT_CLASS =
  /^(\d{3}(?:er)?|RS\s?\d+|Opti|Laser.*|Teeny|Finn|Korsar|Holzboot|Eigenbau|Vaurien)$/i

/** Tab-getrennte Crewteile: „Manthey und⇥Otto“, „Sprondel,⇥Katharina“, „Denninger⇥und Sieder“. */
function joinCrew(parts: string[]): string {
  return parts.reduce((crew, part) => {
    if (!crew) return part
    if (/(\bund|[,+&])$/.test(crew) || /^(und\b|[+&])/.test(part)) return `${crew} ${part}`
    return `${crew}, ${part}`
  }, '')
}

const HEADER = /^(An|Ab)segeln(?:\s+am)?\s+(\d{1,2})\.\s*([A-Za-zä]+)\s+(\d{4})/i
const SECTION = /Ergebnis der Wettfahrten (\d{4})/i
const RESULT = /^(\d{1,2})\. ([\s\S]+)$/

/** „Name auf Klasse / Boot“, „Name - Klasse“ oder nur „Name“. */
export function parseResultLine(place: number, rest: string): LegacyResult {
  const raw = rest.replace(/[\s-]+$/, '')
  // Tabs trennen Crewmitglieder; ohne Trennzeichen kann der letzte Teil die Bootsklasse sein.
  const tabParts = (segment: string) =>
    segment
      .split(/\t+/)
      .map(collapseWhitespace)
      .filter((part) => part && part !== '-')
  const onBoat = /^([\s\S]+?)\s+auf\s+(\S[\s\S]*)$/i.exec(raw)
  const dashed = /^([\s\S]+?)\s+-\s*(\S[\s\S]*)$/.exec(raw)
  const parts = tabParts(raw)
  const trailingClass = parts.length > 1 && BOAT_CLASS.test(parts.at(-1) ?? '') ? parts.pop() : null
  const [crew, boat] = onBoat
    ? [joinCrew(tabParts(onBoat[1] ?? '')), onBoat[2]]
    : dashed
      ? [joinCrew(tabParts(dashed[1] ?? '')), dashed[2]]
      : [joinCrew(parts), trailingClass ?? null]
  const text = collapseWhitespace(raw)
  const [boatClass, boatName] = boat
    ? boat.split(/\s+\/\s+/).map((part) => collapseWhitespace(part))
    : [null, null]
  return {
    place,
    crew: collapseWhitespace(crew || text).replace(/\s+und$/, ''),
    boatClass: boatClass?.length ? boatClass : null,
    boatName: boatName?.length ? boatName : null,
  }
}

export function parseRegattas(html: string): LegacyRegatta[] {
  const lines = decodeEntities(
    mainContent(html)
      .replace(/<br\s*\/?>|<\/?h\d[^>]*>|<\/?p[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ' '),
  )
    .split('\n')
    .map((line) => line.replace(/^[ \t]+|[ \t]+$/g, ''))
    .filter(Boolean)
  const regattas: LegacyRegatta[] = []
  let sectionYear: number | null = null
  let current: LegacyRegatta | null = null

  for (const line of lines) {
    const section = SECTION.exec(line)
    if (section) {
      sectionYear = Number(section[1])
      current = null
      continue
    }
    const header = HEADER.exec(line)
    if (header) {
      const month = monthFromName(header[3] ?? '')
      const parsedYear = Number(header[4])
      // Tippfehler der alten Seite: Jahr der Überschrift hat Vorrang.
      const year = sectionYear ?? parsedYear
      if (!month) continue
      const kind = header[1]?.toLowerCase() === 'an' ? 'Ansegeln' : 'Absegeln'
      const title = `${kind} ${year}`
      current = {
        title,
        slug: slugify(title),
        date: toIsoDate({ year, month, day: Number(header[2]) }),
        results: [],
        youthTrophy: null,
      }
      regattas.push(current)
      continue
    }
    const result = RESULT.exec(line.replace(/^(\d{1,2})\.\t+/, '$1. '))
    if (current && result) {
      const youth = /\s+-\s+Jugendpokalsieger\s*$/i
      const rest = result[2] ?? ''
      const parsed = parseResultLine(Number(result[1]), rest.replace(youth, ''))
      if (youth.test(rest)) current.youthTrophy = parsed.crew
      current.results.push(parsed)
    }
  }

  return regattas
    .filter((regatta) => regatta.results.length > 0)
    .map((regatta) => ({
      ...regatta,
      results: [...regatta.results].sort((a, b) => a.place - b.place),
    }))
}
