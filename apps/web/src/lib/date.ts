const TIME_ZONE = 'Europe/Berlin'

const dateFormatter = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: TIME_ZONE,
})

const shortDateFormatter = new Intl.DateTimeFormat('de-DE', {
  weekday: 'short',
  day: '2-digit',
  month: '2-digit',
  timeZone: TIME_ZONE,
})

const timeFormatter = new Intl.DateTimeFormat('de-DE', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: TIME_ZONE,
})

const monthFormatter = new Intl.DateTimeFormat('de-DE', {
  month: 'long',
  year: 'numeric',
  timeZone: TIME_ZONE,
})

const dayFormatter = new Intl.DateTimeFormat('de-DE', { day: 'numeric', timeZone: TIME_ZONE })
const monthShortFormatter = new Intl.DateTimeFormat('de-DE', {
  month: 'short',
  timeZone: TIME_ZONE,
})

const toDate = (value: string | Date) => (typeof value === 'string' ? new Date(value) : value)

/** „12. Juni 2026“ */
export const formatDate = (value: string | Date) => dateFormatter.format(toDate(value))

/** „Fr., 12.06.“ */
export const formatShortDate = (value: string | Date) => shortDateFormatter.format(toDate(value))

/** „15:30“ */
export const formatTime = (value: string | Date) => timeFormatter.format(toDate(value))

/** „Juni 2026“ */
export const formatMonth = (value: string | Date) => monthFormatter.format(toDate(value))

/** „12“ */
export const formatDay = (value: string | Date) => dayFormatter.format(toDate(value))

/** „Juni“ (abgekürzt, ohne Punkt) */
export const formatMonthShort = (value: string | Date) =>
  monthShortFormatter.format(toDate(value)).replace('.', '')

/** Gruppiert sortierte Elemente nach Monat („Juni 2026“). */
export function groupByMonth<T>(items: readonly T[], getDate: (item: T) => string) {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const key = formatMonth(getDate(item))
    const group = groups.get(key)
    if (group) {
      group.push(item)
    } else {
      groups.set(key, [item])
    }
  }
  return [...groups].map(([month, entries]) => ({ month, entries }))
}
