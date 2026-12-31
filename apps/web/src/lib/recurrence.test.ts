import { describe, expect, it } from 'vitest'
import { expandOccurrences, upcomingOccurrences } from './recurrence'

const training = {
  _id: 'training',
  start: '2027-10-15T13:00:00Z',
  end: '2027-10-15T16:00:00Z',
  recurrence: { frequency: 'weekly' as const, until: '2027-11-05', exceptions: ['2027-10-22'] },
}

describe('expandOccurrences', () => {
  it('returns single events unchanged', () => {
    const single = { _id: 'a', start: '2027-04-11T08:00:00Z', end: null }
    expect(expandOccurrences(single)).toEqual([single])
  })

  it('keeps the berlin wall time across the dst change and skips exceptions', () => {
    const occurrences = expandOccurrences(training)
    expect(occurrences.map((o) => [o._id, o.start, o.end])).toEqual([
      ['training:2027-10-15', '2027-10-15T13:00:00.000Z', '2027-10-15T16:00:00.000Z'],
      ['training:2027-10-29', '2027-10-29T13:00:00.000Z', '2027-10-29T16:00:00.000Z'],
      ['training:2027-11-05', '2027-11-05T14:00:00.000Z', '2027-11-05T17:00:00.000Z'],
    ])
  })
})

describe('upcomingOccurrences', () => {
  it('merges series with single events, drops past ones and applies the limit', () => {
    const single = { _id: 'jhv', start: '2027-10-30T08:00:00Z', end: null }
    const result = upcomingOccurrences([single, training], new Date('2027-10-20T00:00:00Z'), 2)
    expect(result.map((o) => o._id)).toEqual(['training:2027-10-29', 'jhv'])
  })
})
