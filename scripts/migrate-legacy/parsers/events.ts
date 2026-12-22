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
  const cleaned = text.replace(/[,\s]+$/, '')
  const separator = /^([^:,]+?)\s*[:,]\s+(.+)$/.exec(cleaned)
  if (separator && (separator[1]?.length ?? 0) >= 4) {
    return { title: separator[1] ?? cleaned, note: separator[2] ?? null }
  }
  return { title: cleaned, note: null }
}

/** Liest „Termine 2026/27“-Listen: „Sa 6.03. 9.00 Arbeitseinsatz: …“. */
export function parseEvents(html: string): LegacyEvent[] {
  const lines = textLines(mainContent(html))
  const yearsLine = lines.find((line) => /Termine\s+\d{4}/.test(line)) ?? ''
  const firstYear = Number(/(\d{4})/.exec(yearsLine)?.[1] ?? new Date().getFullYear())
  let previous = `${firstYear}-01-01`

  const events: LegacyEvent[] = []
  for (const line of lines) {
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

    events.push({
      id: `${toIsoDate(date)}-${slugify(title).slice(0, 40)}`,
      title,
      start,
      end,
      allDay,
      category: categorize(`${title} ${note ?? ''}`),
      note,
    })
  }
  return events
}
