import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ContactFormStatus } from './ContactFormStatus'

describe('ContactFormStatus', () => {
  it('confirms success politely', () => {
    render(<ContactFormStatus result={{ ok: true }} />)
    expect(screen.getByRole('status')).toHaveTextContent('Danke für deine Nachricht!')
  })

  it('explains rate limiting as an alert', () => {
    render(<ContactFormStatus result={{ ok: false, reason: 'rate-limited' }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Zu viele Anfragen')
  })
})
