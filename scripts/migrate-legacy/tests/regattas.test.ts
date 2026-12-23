import { describe, expect, it } from 'vitest'
import { parseRegattas, parseResultLine } from '../parsers/regattas.ts'

const page = (body: string) => `<div id="left"><h1>SGK</h1>${body}</div><div id="right"></div>`

describe('parseResultLine', () => {
  it('reads „auf Klasse / Boot“', () => {
    expect(parseResultLine(3, 'Martin Scott und\tChristian Mantey auf \t420 / Aeneis')).toEqual({
      place: 3,
      crew: 'Martin Scott und Christian Mantey',
      boatClass: '420',
      boatName: 'Aeneis',
    })
  })

  it('reads „Name - Klasse“, also without space after the dash', () => {
    expect(parseResultLine(1, 'Georg Siebeck - Finn')).toMatchObject({
      crew: 'Georg Siebeck',
      boatClass: 'Finn',
    })
    expect(parseResultLine(3, 'Arnim und Fabian Höchst -420')).toMatchObject({ boatClass: '420' })
  })

  it('treats tab-separated names as crew', () => {
    expect(parseResultLine(9, 'Roland Bürkle\tBarbara Gerhold')).toEqual({
      place: 9,
      crew: 'Roland Bürkle, Barbara Gerhold',
      boatClass: null,
      boatName: null,
    })
  })
})

describe('parseResultLine crews', () => {
  it('joins tab-separated crew parts without stray commas', () => {
    expect(parseResultLine(6, 'Christian Manthey und\tOtto').crew).toBe(
      'Christian Manthey und Otto',
    )
    expect(parseResultLine(10, 'Johannes Sprondel,\tKatharina + Mattes Sprondel').crew).toBe(
      'Johannes Sprondel, Katharina + Mattes Sprondel',
    )
    expect(parseResultLine(12, 'Georg Denninger\tund Achim Sieder').crew).toBe(
      'Georg Denninger und Achim Sieder',
    )
  })

  it('takes a trailing boat class from tab-separated lines', () => {
    expect(parseResultLine(7, 'Martin Handel\tChristan Manthey\t505')).toMatchObject({
      crew: 'Martin Handel, Christan Manthey',
      boatClass: '505',
    })
    expect(parseResultLine(4, 'Christian Manthey\tJona (J) Otto (J) -\t420er ')).toMatchObject({
      crew: 'Christian Manthey, Jona (J) Otto (J)',
      boatClass: '420er',
    })
  })
})

describe('parseRegattas', () => {
  it('reads the youth trophy note', () => {
    const [regatta] = parseRegattas(
      page(`Ansegeln 22. April 2018<br>1. Arnulf Hämmerle - Laser<br>
        5. Kai und Pia Ortlieb - Teeny - Jugendpokalsieger<br>`),
    )
    expect(regatta?.youthTrophy).toBe('Kai und Pia Ortlieb')
    expect(regatta?.results[1]).toMatchObject({ crew: 'Kai und Pia Ortlieb', boatClass: 'Teeny' })
  })

  it('splits sections into regattas and prefers the section year', () => {
    const regattas = parseRegattas(
      page(`<h3>Ergebnis der Wettfahrten 2019</h3>
        Absegeln 13. Oktober 2018 <A href="Bilder_13.10.2019/index.html">Bilder</a><br><br>
        2. J&uuml;rgen Fischer<br>
        1. Fabian Marx<br>
        <br>Ansegeln 07. April 2019<br><br>
        1.\tUte Bertsche\t<br>
        Ansegeln 01. April 2019<br><br>`),
    )
    expect(regattas.map(({ title, slug, date }) => ({ title, slug, date }))).toEqual([
      { title: 'Absegeln 2019', slug: 'absegeln-2019', date: '2019-10-13' },
      { title: 'Ansegeln 2019', slug: 'ansegeln-2019', date: '2019-04-07' },
    ])
    expect(regattas[0]?.results.map((result) => result.crew)).toEqual([
      'Fabian Marx',
      'Jürgen Fischer',
    ])
  })
})
