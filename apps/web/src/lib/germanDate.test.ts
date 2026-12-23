import { describe, expect, it } from 'vitest'
import { formatGermanDate, isValidBirthDate, maskGermanDate, parseGermanDate } from './germanDate'

describe('germanDate', () => {
  it('parses existing dates only', () => {
    expect(parseGermanDate('29.02.2024')).toEqual(new Date(2024, 1, 29))
    expect(parseGermanDate('29.02.2023')).toBeNull()
    expect(parseGermanDate('2024-02-01')).toBeNull()
  })

  it('formats with leading zeros', () => {
    expect(formatGermanDate(new Date(2010, 2, 5))).toBe('05.03.2010')
  })

  it('inserts dots while typing', () => {
    expect(maskGermanDate('12')).toBe('12')
    expect(maskGermanDate('1203')).toBe('12.03')
    expect(maskGermanDate('12.03.20101')).toBe('12.03.2010')
    expect(maskGermanDate('ab')).toBe('')
  })

  it('accepts plausible birth dates', () => {
    const today = new Date(2026, 11, 23)
    expect(isValidBirthDate('05.03.2010', today)).toBe(true)
    expect(isValidBirthDate('24.12.2026', today)).toBe(false)
    expect(isValidBirthDate('01.01.1899', today)).toBe(false)
  })
})
