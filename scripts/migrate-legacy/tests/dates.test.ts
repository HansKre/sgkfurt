import { describe, expect, it } from 'vitest'
import { berlinToIso, findGermanDate, findGermanDateLoose, resolveYear } from '../dates.ts'

describe('dates', () => {
  it('finds long and numeric german dates', () => {
    expect(findGermanDate('Absegeln am 12. Oktober 2025')).toEqual({
      year: 2025,
      month: 10,
      day: 12,
    })
    expect(findGermanDate('Bilder_06_04_2025')).toEqual({ year: 2025, month: 4, day: 6 })
    expect(findGermanDate('am 21.11.2025 fand')).toEqual({ year: 2025, month: 11, day: 21 })
  })

  it('accepts dates without year when asked', () => {
    expect(findGermanDateLoose('Am 9. Mai findet', 2026)).toEqual({ year: 2026, month: 5, day: 9 })
    expect(findGermanDateLoose('Ende März', 2026)).toBeNull()
  })

  it('picks the year matching the weekday', () => {
    expect(resolveYear(6, 3, 6, [2026, 2027])).toBe(2027)
    expect(resolveYear(6, 3, null, [2026, 2027])).toBe(2026)
  })

  it('converts Berlin local time across daylight saving', () => {
    expect(berlinToIso({ year: 2027, month: 3, day: 6 }, 9)).toBe('2027-03-06T08:00:00.000Z')
    expect(berlinToIso({ year: 2027, month: 7, day: 10 }, 9)).toBe('2027-07-10T07:00:00.000Z')
  })
})
