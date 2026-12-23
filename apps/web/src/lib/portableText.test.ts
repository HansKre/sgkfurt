import { describe, expect, it } from 'vitest'
import { type RichTextInput, startsWithText, toPlainText, toPortableText } from './portableText'

const input: RichTextInput = [
  {
    _key: 'a',
    _type: 'block',
    children: [{ _key: 's1', _type: 'span', text: 'Hallo' }],
    style: null,
    listItem: null,
    level: null,
    markDefs: null,
  },
  {
    _key: 'b',
    _type: 'block',
    children: [{ _key: 's2', _type: 'span', text: 'Punkt' }],
    style: 'normal',
    listItem: 'bullet',
    level: null,
    markDefs: [],
  },
  {
    _key: 'c',
    _type: 'imageWithAlt',
    asset: { _ref: 'image-abc-10x10-jpg', _type: 'reference' },
    alt: 'Boot',
    caption: null,
  },
]

describe('toPortableText', () => {
  it('fills defaults for null fields', () => {
    const [first] = toPortableText(input)
    expect(first).toEqual({
      _key: 'a',
      _type: 'block',
      style: 'normal',
      children: [{ _key: 's1', _type: 'span', text: 'Hallo', marks: [] }],
      markDefs: [],
    })
  })

  it('keeps list metadata with default level', () => {
    expect(toPortableText(input)[1]).toMatchObject({ listItem: 'bullet', level: 1 })
  })

  it('passes images through', () => {
    expect(toPortableText(input)[2]).toMatchObject({ _type: 'imageWithAlt', alt: 'Boot' })
  })

  it('returns an empty array for missing input', () => {
    expect(toPortableText(null)).toEqual([])
  })
})

describe('toPlainText', () => {
  it('joins block text', () => {
    expect(toPlainText(input)).toBe('Hallo Punkt')
  })
})

describe('startsWithText', () => {
  it('detects a lead that repeats the beginning of the body', () => {
    expect(startsWithText(input, 'Hallo  Punkt')).toBe(true)
    expect(startsWithText(input, 'Hallo …')).toBe(true)
    expect(startsWithText(input, 'Anderer Vorspann')).toBe(false)
    expect(startsWithText(input, '')).toBe(false)
  })
})
