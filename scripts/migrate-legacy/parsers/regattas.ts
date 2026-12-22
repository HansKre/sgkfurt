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
}

const HEADER = /^(An|Ab)segeln(?:\s+am)?\s+(\d{1,2})\.\s*([A-Za-zä]+)\s+(\d{4})/i
const SECTION = /Ergebnis der Wettfahrten (\d{4})/i
const RESULT = /^(\d{1,2})\. ([\s\S]+)$/

/** „Name auf Klasse / Boot“, „Name - Klasse“ oder nur „Name“. */
export function parseResultLine(place: number, rest: string): LegacyResult {
  const text = collapseWhitespace(rest).replace(/\s*-\s*$/, '')
  const onBoat = /^(.+?)\s+auf\s+(.+)$/i.exec(text)
  const dashed = /^(.+?)\s+-\s*(\S.*)$/.exec(text)
  // Ohne Bootsangabe trennen Tabs mehrere Crewmitglieder.
  const crewOnly = rest.split(/\t+/).map(collapseWhitespace).filter(Boolean).join(', ')
  const [crew, boat] = onBoat
    ? [onBoat[1], onBoat[2]]
    : dashed
      ? [dashed[1], dashed[2]]
      : [crewOnly, null]
  const [boatClass, boatName] = boat
    ? boat.split(/\s+\/\s+/).map((part) => collapseWhitespace(part))
    : [null, null]
  return {
    place,
    crew: collapseWhitespace(crew ?? text).replace(/\s+und$/, ''),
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
      }
      regattas.push(current)
      continue
    }
    const result = RESULT.exec(line.replace(/^(\d{1,2})\.\t+/, '$1. '))
    if (current && result) {
      current.results.push(parseResultLine(Number(result[1]), result[2] ?? ''))
    }
  }

  return regattas
    .filter((regatta) => regatta.results.length > 0)
    .map((regatta) => ({
      ...regatta,
      results: [...regatta.results].sort((a, b) => a.place - b.place),
    }))
}
