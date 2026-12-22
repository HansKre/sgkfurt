import { describe, expect, it } from 'vitest'
import { getSeasonStatus } from './season'

describe('getSeasonStatus', () => {
  it('is open during summer and closes on 1 November', () => {
    const status = getSeasonStatus(new Date(2026, 6, 15))
    expect(status).toEqual({ kind: 'open', closesOn: new Date(2026, 10, 1) })
  })

  it('is open on 1 March', () => {
    expect(getSeasonStatus(new Date(2026, 2, 1)).kind).toBe('open')
  })

  it('is closed on 1 November and opens next March', () => {
    expect(getSeasonStatus(new Date(2026, 10, 1))).toEqual({
      kind: 'closed',
      opensOn: new Date(2027, 2, 1),
    })
  })

  it('is closed on 29 February in a leap year', () => {
    expect(getSeasonStatus(new Date(2028, 1, 29))).toEqual({
      kind: 'closed',
      opensOn: new Date(2028, 2, 1),
    })
  })
})
