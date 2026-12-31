import { berlinDateKey, berlinParts, berlinWallTimeToUtc } from './berlinTime'

export type Recurrence = {
  frequency: 'weekly'
  until: string
  exceptions?: string[] | null
}

type RecurringEvent = {
  _id: string
  start: string
  end: string | null
  recurrence?: Recurrence | null
}

const DAYS_PER_STEP: Record<Recurrence['frequency'], number> = { weekly: 7 }
const MAX_OCCURRENCES = 520

/**
 * Löst eine Serie in Einzeltermine auf (Berliner Wanduhrzeit bleibt über die Zeitumstellung
 * gleich). Termine ohne Wiederholung kommen unverändert zurück.
 */
export function expandOccurrences<T extends RecurringEvent>(event: T): T[] {
  const { recurrence } = event
  if (!recurrence) return [event]

  const first = berlinParts(event.start)
  const duration = event.end ? Date.parse(event.end) - Date.parse(event.start) : null
  const exceptions = new Set(recurrence.exceptions ?? [])
  const step = DAYS_PER_STEP[recurrence.frequency]
  const occurrences: T[] = []

  for (let index = 0; index < MAX_OCCURRENCES; index++) {
    const date = new Date(Date.UTC(first.year, first.month - 1, first.day + index * step, 12))
    const key = date.toISOString().slice(0, 10)
    if (key > recurrence.until) break
    if (exceptions.has(key)) continue
    const startMs = berlinWallTimeToUtc({
      ...first,
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
    })
    occurrences.push({
      ...event,
      _id: `${event._id}:${berlinDateKey(startMs)}`,
      start: new Date(startMs).toISOString(),
      end: duration === null ? null : new Date(startMs + duration).toISOString(),
    })
  }
  return occurrences
}

/** Alle Einzeltermine, die zu `now` noch nicht vorbei sind, chronologisch. */
export function upcomingOccurrences<T extends RecurringEvent>(
  events: readonly T[],
  now: Date,
  limit: number,
): T[] {
  return events
    .flatMap(expandOccurrences)
    .filter((event) => Date.parse(event.end ?? event.start) >= now.getTime())
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .slice(0, limit)
}
