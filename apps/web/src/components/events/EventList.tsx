import type { UPCOMING_EVENTS_QUERY_RESULT } from '~/sanity/sanity.types'
import { EventRow } from './EventRow'

type Props = {
  events: UPCOMING_EVENTS_QUERY_RESULT
}

export function EventList({ events }: Props) {
  return (
    <ul data-testid="event-list" className="divide-y divide-kiesgrau-dunkel">
      {events.map((event) => (
        <EventRow key={event._id} event={event} />
      ))}
    </ul>
  )
}
