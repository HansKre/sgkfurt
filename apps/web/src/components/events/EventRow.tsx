import { MapPin } from 'lucide-react'
import { formatShortDate, formatTime } from '~/lib/date'
import { categoryLabel } from '~/lib/events'
import type { UPCOMING_EVENTS_QUERY_RESULT } from '~/sanity/sanity.types'
import { EventDateBadge } from './EventDateBadge'

type Props = {
  event: UPCOMING_EVENTS_QUERY_RESULT[number]
}

export function EventRow({ event }: Props) {
  return (
    <li data-testid="event-row" className="flex gap-4 py-4">
      <EventDateBadge start={event.start} />
      <div className="min-w-0 flex-1">
        <p className="text-sm text-tinte-leise">
          {categoryLabel(event.category)} · <EventTime event={event} />
        </p>
        <h3 className="font-sans text-lg font-bold text-pretty text-tinte">{event.title}</h3>
        {event.location ? (
          <p className="mt-1 flex items-center gap-1 text-sm text-tinte-leise">
            <MapPin aria-hidden className="size-4" /> {event.location}
          </p>
        ) : null}
        {event.note ? <p className="mt-2">{event.note}</p> : null}
      </div>
    </li>
  )
}

function EventTime({ event }: Props) {
  const date = formatShortDate(event.start)
  const endDate = event.end ? formatShortDate(event.end) : null
  if (endDate && endDate !== date) {
    return (
      <time dateTime={event.start} className="whitespace-nowrap">
        {date} – {endDate}
      </time>
    )
  }
  if (event.allDay) {
    return (
      <time dateTime={event.start} className="whitespace-nowrap">
        {date}, ganztägig
      </time>
    )
  }
  const end = event.end ? `–${formatTime(event.end)}` : ''
  return (
    <time dateTime={event.start} className="whitespace-nowrap">
      {date}, {formatTime(event.start)}
      {end} Uhr
    </time>
  )
}
