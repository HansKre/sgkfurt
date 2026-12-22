import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Wordmark } from './Wordmark'

describe('Wordmark', () => {
  it('renders the club name with three highlighted initials', () => {
    render(<Wordmark />)
    expect(screen.getByTestId('wordmark')).toHaveTextContent(
      'Segler-Gemeinschaft Kirchentellinsfurt',
    )
    const initials = screen.getAllByTestId('wordmark-initial')
    expect(initials.map((initial) => initial.textContent)).toEqual(['S', 'G', 'K'])
  })

  it('uses the lighter red on dark backgrounds', () => {
    render(<Wordmark tone="light" />)
    expect(screen.getAllByTestId('wordmark-initial')[0]).toHaveClass('text-startflagge-hell')
  })
})
