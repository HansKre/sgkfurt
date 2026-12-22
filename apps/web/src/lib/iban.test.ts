import { describe, expect, it } from 'vitest'
import { compactIban, formatIban } from './iban'

describe('iban', () => {
  it('groups into blocks of four', () => {
    expect(formatIban('de02120300000000202051')).toBe('DE02 1203 0000 0000 2020 51')
  })

  it('removes whitespace for copying', () => {
    expect(compactIban('DE02 1203 0000 0000 2020 51')).toBe('DE02120300000000202051')
  })
})
