import { type DateArray, type EventAttributes, createEvents } from 'ics'
import { categoryLabel } from './events'
import { SITE_NAME } from './site'

export type CalendarEvent = {
  _id: string
  _updatedAt: string
  title: string
  start: string
  end: string | null
  allDay: boolean | null
  location: string | null
  category: string | null
  note: string | null
}

const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000

/** Datum im Kalender des Vereins (Europe/Berlin) als [Jahr, Monat, Tag]. */
function toBerlinDateArray(iso: string): DateArray {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso))
  const [year, month, day] = parts.split('-').map(Number)
  return [year ?? 1970, month ?? 1, day ?? 1]
}

function nextDay([year, month, day]: DateArray): DateArray {
  const date = new Date(Date.UTC(year, month - 1, day + 1))
  return [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()]
}

export function toIcsEvent(event: CalendarEvent, siteUrl: string): EventAttributes {
  const common = {
    uid: `${event._id}@sgkfurt.de`,
    title: event.title,
    location: event.location ?? undefined,
    description: event.note ?? undefined,
    categories: [categoryLabel(event.category)],
    url: new URL('/termine', siteUrl).toString(),
    lastModified: new Date(event._updatedAt).getTime(),
    productId: 'sgkfurt.de/termine',
  }

  if (event.allDay) {
    const startDay = toBerlinDateArray(event.start)
    const endDay = nextDay(toBerlinDateArray(event.end ?? event.start))
    return { ...common, start: startDay, end: endDay }
  }

  const start = new Date(event.start).getTime()
  const end = event.end ? new Date(event.end).getTime() : start + DEFAULT_DURATION_MS
  return {
    ...common,
    start,
    startInputType: 'utc',
    startOutputType: 'utc',
    end,
    endInputType: 'utc',
    endOutputType: 'utc',
  }
}

export function buildCalendar(events: CalendarEvent[], siteUrl: string): string {
  const { error, value } = createEvents(
    events.map((event) => toIcsEvent(event, siteUrl)),
    { calName: SITE_NAME, productId: 'sgkfurt.de/termine', method: 'PUBLISH' },
  )
  if (error || !value) {
    throw new Error(`Kalender konnte nicht erzeugt werden: ${error?.message ?? 'unbekannt'}`)
  }
  return value
}
