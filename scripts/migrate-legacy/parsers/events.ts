import { berlinToIso, type CalendarDate, resolveYear, toIsoDate, weekdayIndex } from '../dates.ts'
import { mainContent, slugify, textLines } from '../html.ts'

export type EventCategory = 'regatta' | 'arbeitseinsatz' | 'training' | 'versammlung' | 'sonstiges'

export type LegacyEvent = {
  id: string
  title: string
  start: string
  end: string | null
  allDay: boolean
  category: EventCategory
  note: string | null
  location: string | null
}

const CLUB_GROUNDS = 'SGK-Gelände, Baggersee Kirchentellinsfurt'

/** Ort nach Titel: Ausflüge und Gemeindetermine liegen nicht am Vereinsgelände. */
export function locationFor(title: string, category: EventCategory): string | null {
  if (/schluchsee/i.test(title)) return 'Schluchsee'
  if (/dorfstra|gemarkung|gemeinde/i.test(title)) return 'Kirchentellinsfurt'
  if (category === 'versammlung') return null
  return CLUB_GROUNDS
}

const LINE =
  /^(Mo|Di|Mi|Do|Fr|Sa|So)(?:\s*[–-]\s*(?:Mo|Di|Mi|Do|Fr|Sa|So))?\.?\s+(\d{1,2})\.(\d{1,2})\.(?:\s*[–-]\s*(\d{1,2})\.(\d{1,2})\.)?,?\s*(?:ab\s+)?(?:(\d{1,2})[.:](\d{2})|(\d{1,2})\s*-\s*(\d{1,2})[.:](\d{2}))?\s*(.+)$/

export function categorize(text: string): EventCategory {
  const lower = text.toLowerCase()
  if (lower.includes('regatta')) return 'regatta'
  if (lower.includes('versammlung')) return 'versammlung'
  if (/arbeitseinsatz|putz|auswintern|einlagern|bootscheck/.test(lower)) return 'arbeitseinsatz'
  if (/training|kinder|jugend|segelkurs/.test(lower)) return 'training'
  return 'sonstiges'
}

function splitTitle(text: string): { title: string; note: string | null } {
  const cleaned = text
    .replace(/[,\s]*(\.\.\.|…)?[,\s]*$/, '')
    // „Abendregatta -12.10.“ → „Abendregatta (bis 12.10.)“
    .replace(/\s+-\s*(\d{1,2}\.\d{1,2}\.)$/, ' (bis $1)')
  const separator = /^([^:,]+?)\s*([:,])\s+(.+)$/.exec(cleaned)
  const [, title = '', mark = '', note = ''] = separator ?? []
  // Nach einem Komma nur abtrennen, wenn mehr als ein Wort folgt („Auswintern, Bootscheck“).
  if (separator && title.length >= 4 && (mark === ':' || note.includes(' '))) {
    return { title, note }
  }
  return { title: cleaned, note: null }
}

/** „Segelkurs für Unerfahrene jeweils Sa 10.00-12.00 - 17.4./ 24.4./ 8.5./15.5.“ */
const SERIES =
  /^(.+?)\s+jeweils\s+(Mo|Di|Mi|Do|Fr|Sa|So)\.?\s+(\d{1,2})[.:](\d{2})\s*-\s*(\d{1,2})[.:](\d{2})\s*-\s*(.+)$/

function parseSeries(line: string, firstYear: number): LegacyEvent[] {
  const match = SERIES.exec(line)
  if (!match) return []
  const [, title = '', weekday = '', startHour, startMinute, endHour, endMinute, dates = ''] = match
  return [...dates.matchAll(/(\d{1,2})\.(\d{1,2})\./g)].map(([, day, month]) => {
    const candidates = [firstYear, firstYear + 1, firstYear + 2]
    const year = resolveYear(Number(day), Number(month), weekdayIndex(weekday), candidates)
    const date: CalendarDate = { year, month: Number(month), day: Number(day) }
    const category = categorize(title)
    return {
      id: `${toIsoDate(date)}-${slugify(title).slice(0, 40)}`,
      title,
      start: berlinToIso(date, Number(startHour), Number(startMinute)),
      end: berlinToIso(date, Number(endHour), Number(endMinute)),
      allDay: false,
      category,
      note: null,
      location: locationFor(title, category),
    }
  })
}

/** Liest „Termine 2026/27“-Listen: „Sa 6.03. 9.00 Arbeitseinsatz: …“. */
export function parseEvents(html: string): LegacyEvent[] {
  const lines = textLines(mainContent(html))
  const yearsLine = lines.find((line) => /Termine\s+\d{4}/.test(line)) ?? ''
  const firstYear = Number(/(\d{4})/.exec(yearsLine)?.[1] ?? new Date().getFullYear())
  let previous = `${firstYear}-01-01`

  const events: LegacyEvent[] = []
  for (const line of lines) {
    const series = parseSeries(line, firstYear)
    if (series.length > 0) {
      events.push(...series)
      continue
    }
    const match = LINE.exec(line)
    if (!match) continue
    const [
      ,
      weekday = '',
      day = '',
      month = '',
      endDay,
      endMonth,
      hour,
      minute,
      rangeStart,
      rangeEndHour,
      rangeEndMinute,
      rest = '',
    ] = match
    // Liste ist chronologisch: nur Jahre ab dem vorigen Termin, dann Wochentag als Hinweis.
    const candidates = [firstYear, firstYear + 1, firstYear + 2].filter(
      (candidate) =>
        toIsoDate({ year: candidate, month: Number(month), day: Number(day) }) >= previous,
    )
    const year = resolveYear(Number(day), Number(month), weekdayIndex(weekday), candidates)
    const date: CalendarDate = { year, month: Number(month), day: Number(day) }
    previous = toIsoDate(date)
    const { title, note } = splitTitle(rest)
    const startHour = hour ?? rangeStart
    const allDay = startHour === undefined
    const endDate: CalendarDate | null =
      endDay && endMonth
        ? {
            year: Number(endMonth) < date.month ? year + 1 : year,
            month: Number(endMonth),
            day: Number(endDay),
          }
        : null

    const start = allDay
      ? berlinToIso(date, 12)
      : berlinToIso(date, Number(startHour), Number(minute ?? 0))
    const end = endDate
      ? berlinToIso(endDate, 12)
      : rangeEndHour
        ? berlinToIso(date, Number(rangeEndHour), Number(rangeEndMinute))
        : null

    const category = categorize(`${title} ${note ?? ''}`)
    events.push({
      id: `${toIsoDate(date)}-${slugify(rest.replace(/[,:].*$/, '')).slice(0, 40)}`,
      title,
      start,
      end,
      allDay,
      category,
      note,
      location: locationFor(title, category),
    })
  }
  return events.sort((a, b) => a.start.localeCompare(b.start))
}
