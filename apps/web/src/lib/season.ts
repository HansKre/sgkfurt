export type SeasonStatus = { kind: 'open'; lastDay: Date } | { kind: 'closed'; opensOn: Date }

/** Kalendertag als 12:00 UTC – bleibt in jeder Zeitzone Europas derselbe Tag. */
const day = (year: number, monthIndex: number, date: number) =>
  new Date(Date.UTC(year, monthIndex, date, 12))

function berlinYearMonth(now: Date): { year: number; month: number } {
  const [year, month] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
  })
    .format(now)
    .split('-')
    .map(Number)
  return { year: year ?? now.getUTCFullYear(), month: (month ?? 1) - 1 }
}

/**
 * Befahrungsverbot des Baggersees aus Naturschutzgründen: 1. November bis einschließlich 28./29. Februar.
 */
export function getSeasonStatus(now: Date): SeasonStatus {
  const { year, month } = berlinYearMonth(now)

  if (month >= 10) {
    return { kind: 'closed', opensOn: day(year + 1, 2, 1) }
  }
  if (month <= 1) {
    return { kind: 'closed', opensOn: day(year, 2, 1) }
  }
  return { kind: 'open', lastDay: day(year, 9, 31) }
}
