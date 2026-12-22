import { describe, expect, it } from 'vitest'
import { formatDate, formatMonthShort, formatTime, groupByMonth } from './date'

describe('date formatting', () => {
  it('formats in German with Berlin time zone', () => {
    expect(formatDate('2026-06-12T13:30:00Z')).toBe('12. Juni 2026')
    expect(formatTime('2026-06-12T13:30:00Z')).toBe('15:30')
  })

  it('strips the dot from short months', () => {
    expect(formatMonthShort('2026-10-05T10:00:00Z')).toBe('Okt')
  })
})

describe('groupByMonth', () => {
  it('groups consecutive items by month', () => {
    const items = [
      { start: '2026-05-01T10:00:00Z' },
      { start: '2026-05-20T10:00:00Z' },
      { start: '2026-06-02T10:00:00Z' },
    ]
    const groups = groupByMonth(items, (item) => item.start)
    expect(groups.map((group) => [group.month, group.entries.length])).toEqual([
      ['Mai 2026', 2],
      ['Juni 2026', 1],
    ])
  })
})
