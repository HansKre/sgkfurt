import { describe, expect, it } from 'vitest'
import { categorize, parseEvents } from '../parsers/events.ts'

const page = `<div id="left"><h1>SGK</h1>Termine 2026/27:<br />
Fr\t20.11. Mitgliederversammlung<br />
Sa 6.03. 9.00 Arbeitseinsatz: Platzpflege, Baumschnitt<br />
Sa 03.04. 10.00 Auswintern, Bootscheck,<br />
Di 13.04. ab 16:00 Abendregatta<br />
Fr 17.04. Kindertraining<br />
Fr–So 4.6.–6.6. Schluchsee WE<br />
Mo 02.08. 9-15.00 Ferienprogramm<br />
So 17.10., 10.00 Absegelregatta, 1. Start 11.00<br />
Segelkurs für unerfahrene jeweils Sa 10.00-12.00 - 17.4./ 24.4.<br />
geplant</div><div id="right"></div>`

describe('parseEvents', () => {
  const events = parseEvents(page)

  it('parses every dated line in chronological years', () => {
    expect(events.map((event) => event.start.slice(0, 10))).toEqual([
      '2026-11-20',
      '2027-03-06',
      '2027-04-03',
      '2027-04-13',
      '2027-04-17',
      '2027-04-17',
      '2027-04-24',
      '2027-06-04',
      '2027-08-02',
      '2027-10-17',
    ])
  })

  it('keeps times, ranges, notes and categories', () => {
    expect(events[0]).toMatchObject({
      title: 'Mitgliederversammlung',
      allDay: true,
      category: 'versammlung',
    })
    expect(events[1]).toMatchObject({
      title: 'Arbeitseinsatz',
      note: 'Platzpflege, Baumschnitt',
      start: '2027-03-06T08:00:00.000Z',
      category: 'arbeitseinsatz',
    })
    expect(events[7]).toMatchObject({ allDay: true, end: '2027-06-06T10:00:00.000Z' })
    expect(events[8]).toMatchObject({
      start: '2027-08-02T07:00:00.000Z',
      end: '2027-08-02T13:00:00.000Z',
    })
    expect(events[9]).toMatchObject({
      title: 'Absegelregatta',
      note: '1. Start 11.00',
      category: 'regatta',
    })
  })

  it('creates stable ids', () => {
    expect(events[9]?.id).toBe('2027-10-17-absegelregatta')
  })
})

describe('parseEvents details', () => {
  const events = parseEvents(page)

  it('keeps one-word comma suffixes in the title and marks end dates', () => {
    expect(events[2]).toMatchObject({ title: 'Auswintern, Bootscheck', note: null })
    expect(events[3]).toMatchObject({ title: 'Abendregatta' })
  })

  it('expands course series into single events', () => {
    const courses = events.filter((event) => event.title.startsWith('Segelkurs'))
    expect(courses.map(({ start, end }) => [start, end])).toEqual([
      ['2027-04-17T08:00:00.000Z', '2027-04-17T10:00:00.000Z'],
      ['2027-04-24T08:00:00.000Z', '2027-04-24T10:00:00.000Z'],
    ])
    expect(courses[0]?.category).toBe('training')
  })

  it('sets locations by title', () => {
    expect(events.find((event) => event.title === 'Schluchsee WE')?.location).toBe('Schluchsee')
    expect(events[0]?.location).toBeNull()
    expect(events[1]?.location).toBe('SGK-Gelände, Baggersee Kirchentellinsfurt')
  })
})

describe('categorize', () => {
  it('maps keywords to categories', () => {
    expect(categorize('Bootscheck und einlagern')).toBe('arbeitseinsatz')
    expect(categorize('Dorfstraßenfest')).toBe('sonstiges')
  })
})
