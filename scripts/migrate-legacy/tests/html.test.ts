import { describe, expect, it } from 'vitest'
import { anchors, decodeBytes, decodeEntities, mainContent, slugify, textLines } from '../html.ts'

describe('html helpers', () => {
  it('decodes entities with and without semicolon', () => {
    expect(decodeEntities('f&uumlr J&uuml;rgen &amp; &#228;')).toBe('für Jürgen & ä')
  })

  it('falls back to latin-1 for legacy pages', () => {
    expect(decodeBytes(new Uint8Array([0x4d, 0xf6, 0x73]))).toBe('Mös')
    expect(decodeBytes(new TextEncoder().encode('Mös'))).toBe('Mös')
  })

  it('strips the shared page header', () => {
    const html =
      '<div id="left"><h1>SGK</h1><small>Mitglied</small><img src="./images/logo.gif">Inhalt</div><div id="right">Menü</div>'
    expect(mainContent(html).trim()).toBe('Inhalt</div>')
  })

  it('splits text lines at breaks and paragraphs', () => {
    expect(textLines('a<br>b<p>c</p>  ')).toEqual(['a', 'b', 'c'])
  })

  it('reads unquoted and quoted hrefs', () => {
    expect(
      anchors('<A href=Bilder_1.2.2020>Fotos</a> <a href="x.pdf" target=_blank>PDF</a>'),
    ).toEqual([
      { href: 'Bilder_1.2.2020', text: 'Fotos' },
      { href: 'x.pdf', text: 'PDF' },
    ])
  })

  it('slugifies german umlauts', () => {
    expect(slugify('Gemarkungsputzete (Gemeinde K’furt) Größe')).toBe(
      'gemarkungsputzete-gemeinde-k-furt-groesse',
    )
  })
})
