import { beforeEach, describe, expect, it } from 'vitest'
import { htmlToBlocks, resetKeys } from '../blocks.ts'

describe('htmlToBlocks', () => {
  beforeEach(resetKeys)

  it('creates paragraphs with mapped links', () => {
    const [block, ...rest] = htmlToBlocks(
      '<p>Hier das <a href="regatta.html">Gesamtergebnis</a>.</p><p>Zweiter</p>',
      (href) => (href === 'regatta.html' ? '/regatten' : href),
    )
    expect(rest).toHaveLength(1)
    expect(block?.children.map((span) => span.text)).toEqual(['Hier das ', 'Gesamtergebnis', '.'])
    expect(block?.markDefs).toEqual([
      { _type: 'link', _key: expect.any(String) as string, href: '/regatten' },
    ])
    expect(block?.children[1]?.marks).toEqual([block?.markDefs[0]?._key])
  })

  it('maps headings and bold text', () => {
    const blocks = htmlToBlocks('<h3>Wann?</h3><b>Freitags</b> ab 15:30')
    expect(blocks.map((block) => block.style)).toEqual(['h3', 'normal'])
    expect(blocks[1]?.children[0]).toMatchObject({ text: 'Freitags', marks: ['strong'] })
  })

  it('drops empty paragraphs and images', () => {
    expect(htmlToBlocks('<p>&nbsp;</p><p><img src="x.png"></p>')).toEqual([])
  })
})
