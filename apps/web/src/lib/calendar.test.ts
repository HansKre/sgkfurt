import { describe, expect, it } from 'vitest'
import { type CalendarEvent, buildCalendar, toIcsEvent } from './calendar'

const siteUrl = 'https://www.sgkfurt.de'

const base: CalendarEvent = {
  _id: 'evt-1',
  _updatedAt: '2026-01-01T00:00:00Z',
  title: 'Ansegeln',
  start: '2026-05-02T08:00:00Z',
  end: null,
  allDay: false,
  location: 'Baggersee',
  category: 'regatta',
  note: null,
}

describe('toIcsEvent', () => {
  it('defaults to a two hour duration', () => {
    const event = toIcsEvent(base, siteUrl)
    expect('end' in event && event.end).toBe(Date.parse('2026-05-02T10:00:00Z'))
  })

  it('maps all-day events to berlin calendar days with exclusive end', () => {
    const event = toIcsEvent(
      { ...base, allDay: true, start: '2026-07-31T22:30:00Z', end: '2026-08-01T22:00:00Z' },
      siteUrl,
    )
    expect(event.start).toEqual([2026, 8, 1])
    expect('end' in event && event.end).toEqual([2026, 8, 3])
  })
})

describe('buildCalendar', () => {
  it('produces a VCALENDAR with stable uids and category', () => {
    const ics = buildCalendar([base], siteUrl)
    expect(ics).toContain('BEGIN:VCALENDAR')
    expect(ics).toContain('UID:evt-1@sgkfurt.de')
    expect(ics).toContain('SUMMARY:Ansegeln')
    expect(ics).toContain('CATEGORIES:Regatta')
    expect(ics).toContain('X-WR-CALNAME:Segler-Gemeinschaft Kirchentellinsfurt')
  })

  it('emits each occurrence of a series with its own uid', () => {
    const ics = buildCalendar(
      [
        {
          ...base,
          start: '2027-10-22T13:00:00Z',
          end: '2027-10-22T16:00:00Z',
          recurrence: { frequency: 'weekly', until: '2027-11-05', exceptions: ['2027-10-29'] },
        },
      ],
      siteUrl,
    )
    expect(ics).toContain('UID:evt-1:2027-10-22@sgkfurt.de')
    expect(ics).not.toContain('UID:evt-1:2027-10-29@sgkfurt.de')
    expect(ics).toContain('UID:evt-1:2027-11-05@sgkfurt.de')
    expect(ics).toContain('DTSTART:20271105T140000Z')
  })
})
