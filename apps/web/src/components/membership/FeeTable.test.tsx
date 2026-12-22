import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FeeTable } from './FeeTable'

describe('FeeTable', () => {
  it('formats fees as euro and shows the note', () => {
    render(
      <FeeTable
        fees={[{ _key: 'a', label: 'Kinder unter 18', annual: 20, admission: null, note: null }]}
        note="Per Lastschrift"
      />,
    )
    expect(screen.getByRole('rowheader', { name: 'Kinder unter 18' })).toBeInTheDocument()
    expect(screen.getByText(/20\s€/)).toBeInTheDocument()
    expect(screen.getByText('–')).toBeInTheDocument()
    expect(screen.getByText('Per Lastschrift')).toBeInTheDocument()
  })
})
