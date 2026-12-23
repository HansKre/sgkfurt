import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { RichTextInput } from '~/lib/portableText'
import { Prose } from './Prose'

const paragraph = (
  markDefs: NonNullable<Extract<RichTextInput[number], { _type: 'block' }>['markDefs']>,
) => [
  {
    _key: 'b',
    _type: 'block' as const,
    style: 'normal',
    listItem: null,
    level: null,
    children: [
      { _key: 's1', _type: 'span' as const, text: 'Mehr im ', marks: [] },
      { _key: 's2', _type: 'span' as const, text: 'Flyer', marks: ['m'] },
    ],
    markDefs,
  },
]

describe('Prose', () => {
  it('links a download to its current file', () => {
    render(
      <Prose
        value={paragraph([
          { _key: 'm', _type: 'downloadLink', href: 'https://cdn.sanity.io/files/x/y/flyer.pdf' },
        ])}
      />,
    )
    expect(screen.getByRole('link', { name: 'Flyer' })).toHaveAttribute(
      'href',
      'https://cdn.sanity.io/files/x/y/flyer.pdf',
    )
  })

  it('renders plain text when the download has no file', () => {
    render(<Prose value={paragraph([{ _key: 'm', _type: 'downloadLink', href: null }])} />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByTestId('prose')).toHaveTextContent('Mehr im Flyer')
  })
})
