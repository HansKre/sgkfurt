import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { IbanCard } from './IbanCard'

describe('IbanCard', () => {
  it('shows a grouped iban and copies the compact form', async () => {
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    render(<IbanCard holder="SGK" iban="DE96611616960263741001" bic={null} bankName={null} />)

    expect(screen.getByText('DE96 6116 1696 0263 7410 01')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'IBAN kopieren' }))
    expect(writeText).toHaveBeenCalledWith('DE96611616960263741001')
    expect(await screen.findByText('Kopiert')).toBeInTheDocument()
  })
})
