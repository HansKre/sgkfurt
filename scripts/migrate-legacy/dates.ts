const MONTHS: Record<string, number> = {
  januar: 1,
  jan: 1,
  februar: 2,
  feb: 2,
  maerz: 3,
  märz: 3,
  mär: 3,
  april: 4,
  apr: 4,
  mai: 5,
  juni: 6,
  jun: 6,
  juli: 7,
  jul: 7,
  august: 8,
  aug: 8,
  september: 9,
  sep: 9,
  sept: 9,
  oktober: 10,
  okt: 10,
  november: 11,
  nov: 11,
  dezember: 12,
  dez: 12,
}

const WEEKDAYS: Record<string, number> = { so: 0, mo: 1, di: 2, mi: 3, do: 4, fr: 5, sa: 6 }

export type CalendarDate = { year: number; month: number; day: number }

export const pad = (value: number) => String(value).padStart(2, '0')

export const toIsoDate = ({ year, month, day }: CalendarDate) => `${year}-${pad(month)}-${pad(day)}`

export function monthFromName(name: string): number | null {
  return MONTHS[name.toLowerCase().replace('.', '')] ?? null
}

/** Findet „12. Oktober 2025“, „12.10.2025“ oder „12_04_2025“ im Text. */
export function findGermanDate(text: string): CalendarDate | null {
  const long = /(\d{1,2})\.\s*([A-Za-zäÄ]+)\s+(\d{4})/.exec(text)
  if (long) {
    const month = monthFromName(long[2] ?? '')
    if (month) return { year: Number(long[3]), month, day: Number(long[1]) }
  }
  const numeric = /(\d{1,2})[._](\d{1,2})[._](\d{4})/.exec(text)
  if (numeric) {
    return { year: Number(numeric[3]), month: Number(numeric[2]), day: Number(numeric[1]) }
  }
  return null
}

/** Wie `findGermanDate`, akzeptiert aber auch „9. Mai“ und ergänzt dann `fallbackYear`. */
export function findGermanDateLoose(text: string, fallbackYear: number): CalendarDate | null {
  const full = findGermanDate(text)
  if (full) return full
  const short = /(\d{1,2})\.\s*([A-Za-zäÄ]{3,})\b/.exec(text)
  const month = short ? monthFromName(short[2] ?? '') : null
  if (short && month) return { year: fallbackYear, month, day: Number(short[1]) }
  const numeric = /\b(\d{1,2})\.(\d{1,2})\.(?!\d)/.exec(text)
  if (numeric) return { year: fallbackYear, month: Number(numeric[2]), day: Number(numeric[1]) }
  return null
}

export function weekdayIndex(abbreviation: string): number | null {
  return WEEKDAYS[abbreviation.toLowerCase().slice(0, 2)] ?? null
}

/** Wählt aus mehreren Kandidaten-Jahren dasjenige, in dem das Datum auf den Wochentag fällt. */
export function resolveYear(
  day: number,
  month: number,
  weekday: number | null,
  candidates: number[],
): number {
  const fallback = candidates[0] ?? new Date().getFullYear()
  if (weekday === null) return fallback
  return (
    candidates.find((year) => new Date(Date.UTC(year, month - 1, day)).getUTCDay() === weekday) ??
    fallback
  )
}

/** Wandelt eine Berliner Ortszeit in einen ISO-Zeitstempel mit korrektem Offset um. */
export function berlinToIso(date: CalendarDate, hour = 0, minute = 0): string {
  const utcGuess = Date.UTC(date.year, date.month - 1, date.day, hour, minute)
  const offsetName = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Berlin',
    timeZoneName: 'shortOffset',
  })
    .formatToParts(new Date(utcGuess))
    .find((part) => part.type === 'timeZoneName')?.value
  const offsetHours = Number(/GMT([+-]\d+)/.exec(offsetName ?? '')?.[1] ?? '1')
  return new Date(utcGuess - offsetHours * 3_600_000).toISOString()
}
