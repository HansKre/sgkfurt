const TIME_ZONE = 'Europe/Berlin'

export type BerlinParts = {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

const partsFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
})

/** Wanduhrzeit in Europe/Berlin (Monat 1–12). */
export function berlinParts(value: string | Date | number): BerlinParts {
  const parts = Object.fromEntries(
    partsFormatter
      .formatToParts(new Date(value))
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, Number(part.value)]),
  )
  return {
    year: parts.year ?? 1970,
    month: parts.month ?? 1,
    day: parts.day ?? 1,
    hour: parts.hour ?? 0,
    minute: parts.minute ?? 0,
    second: parts.second ?? 0,
  }
}

/** Kalendertag in Berlin als „JJJJ-MM-TT“. */
export function berlinDateKey(value: string | Date | number): string {
  const { year, month, day } = berlinParts(value)
  return [year, month, day].map((n, i) => String(n).padStart(i === 0 ? 4 : 2, '0')).join('-')
}

function offsetMs(utcMs: number): number {
  const p = berlinParts(utcMs)
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - utcMs
}

/** Berliner Wanduhrzeit → UTC-Zeitpunkt (ms); berücksichtigt Sommer-/Winterzeit. */
export function berlinWallTimeToUtc(parts: BerlinParts): number {
  const wall = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  )
  const guess = wall - offsetMs(wall)
  return wall - offsetMs(guess)
}
