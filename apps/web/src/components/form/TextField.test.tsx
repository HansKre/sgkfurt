import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TextField } from './TextField'

describe('TextField', () => {
  it('links label, hint and error for assistive technology', () => {
    render(
      <TextField
        id="name"
        name="name"
        label="Name"
        required
        hint="Vor- und Nachname"
        error="Pflichtfeld"
        value=""
        onChange={vi.fn()}
        onBlur={vi.fn()}
      />,
    )
    const input = screen.getByLabelText(/Name/)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'name-hinweis name-fehler')
    expect(screen.getByRole('alert')).toHaveTextContent('Pflichtfeld')
  })

  it('reports typed values', async () => {
    const onChange = vi.fn()
    render(<TextField id="x" name="x" label="X" value="" onChange={onChange} onBlur={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('X'), 'a')
    expect(onChange).toHaveBeenCalledWith('a')
  })
})
