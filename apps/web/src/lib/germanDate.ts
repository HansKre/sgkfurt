const PATTERN = /^(\d{2})\.(\d{2})\.(\d{4})$/

/** „TT.MM.JJJJ“ → Datum (lokal, 00:00 Uhr) oder `null`, wenn es den Tag nicht gibt. */
export function parseGermanDate(text: string): Date | null {
  const match = PATTERN.exec(text.trim())
  if (!match) return null
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(year, month - 1, day)
  const exists =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  return exists ? date : null
}

export function formatGermanDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}.${month}.${date.getFullYear()}`
}

/** Setzt beim Tippen die Punkte: „1203“ → „12.03“, „12032010“ → „12.03.2010“. */
export function maskGermanDate(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 8)
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean)
  return parts.join('.')
}

export const EARLIEST_BIRTH_YEAR = 1900

/** Gültiges Geburtsdatum: existiert, nicht in der Zukunft, nicht vor 1900. */
export function isValidBirthDate(text: string, today = new Date()): boolean {
  const date = parseGermanDate(text)
  return date !== null && date <= today && date.getFullYear() >= EARLIEST_BIRTH_YEAR
}
