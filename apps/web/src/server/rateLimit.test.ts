import { describe, expect, it } from 'vitest'
import { createRateLimiter } from './rateLimit'

describe('createRateLimiter', () => {
  it('blocks after the limit and resets after the window', () => {
    const isAllowed = createRateLimiter(2, 1000)
    expect(isAllowed('ip', 0)).toBe(true)
    expect(isAllowed('ip', 10)).toBe(true)
    expect(isAllowed('ip', 20)).toBe(false)
    expect(isAllowed('other', 20)).toBe(true)
    expect(isAllowed('ip', 1001)).toBe(true)
  })
})
