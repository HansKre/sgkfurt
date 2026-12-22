import { describe, expect, it } from 'vitest'
import { firstError } from './formErrors'

describe('firstError', () => {
  it('reads strings and issue objects', () => {
    expect(firstError([undefined, { message: 'Pflichtfeld' }])).toBe('Pflichtfeld')
    expect(firstError(['Fehler'])).toBe('Fehler')
    expect(firstError([])).toBeUndefined()
  })
})
