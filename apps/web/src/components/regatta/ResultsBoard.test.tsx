import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ResultsBoard } from './ResultsBoard'

describe('ResultsBoard', () => {
  it('lists results in order with accessible place labels and boat info', () => {
    render(
      <ResultsBoard
        results={[
          { _key: 'a', place: 1, crew: 'Arnim', boatClass: 'Laser', boatName: 'Blitz' },
          { _key: 'b', place: 2, crew: 'Ute', boatClass: null, boatName: null },
        ]}
      />,
    )
    const rows = screen.getAllByTestId('result-row')
    expect(rows).toHaveLength(2)
    expect(screen.getByLabelText('Platz 1')).toBeInTheDocument()
    expect(rows[0]).toHaveTextContent('Laser · Blitz')
    expect(rows[1]).toHaveTextContent('Ute')
    expect(rows[1]).not.toHaveTextContent('·')
  })
})
