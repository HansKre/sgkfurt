import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { RichTextInput } from '~/lib/portableText'
import { RecurringEvents } from './RecurringEvents'

const item = (key: string, text: string, href?: string): RichTextInput[number] => ({
  _key: key,
  _type: 'block',
  style: 'normal',
  listItem: null,
  level: null,
  children: [{ _key: `${key}s`, _type: 'span', text, marks: href ? ['l'] : [] }],
  markDefs: href ? [{ _key: 'l', _type: 'link', href }] : [],
})

describe('RecurringEvents', () => {
  it('renders each paragraph as a list item', () => {
    render(
      <RecurringEvents
        items={[item('a', 'Abendregatta dienstags'), item('b', 'Kindersegeln', '/jugend')]}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Regelmäßige Termine' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Kindersegeln' })).toHaveAttribute('href', '/jugend')
  })

  it('renders nothing without items', () => {
    const { container } = render(<RecurringEvents items={null} />)
    expect(container).toBeEmptyDOMElement()
  })
})
