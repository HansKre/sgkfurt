import { describe, expect, it } from 'vitest'
import { formatDate } from './date'
import { getSeasonStatus } from './season'

describe('getSeasonStatus', () => {
  it('is open during summer until 31 October', () => {
    const status = getSeasonStatus(new Date('2026-07-15T10:00:00Z'))
    expect(status.kind).toBe('open')
    expect(status.kind === 'open' && formatDate(status.lastDay)).toBe('31. Oktober 2026')
  })

  it('is open on 1 March (Berlin time)', () => {
    expect(getSeasonStatus(new Date('2026-02-28T23:30:00Z')).kind).toBe('open')
  })

  it('is closed from 1 November (Berlin time) and opens next March', () => {
    const status = getSeasonStatus(new Date('2026-10-31T23:30:00Z'))
    expect(status.kind).toBe('closed')
    expect(status.kind === 'closed' && formatDate(status.opensOn)).toBe('1. März 2027')
  })

  it('is closed on 29 February in a leap year', () => {
    const status = getSeasonStatus(new Date('2028-02-29T12:00:00Z'))
    expect(status.kind === 'closed' && formatDate(status.opensOn)).toBe('1. März 2028')
  })
})
