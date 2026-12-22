import { groupByMonth } from '~/lib/date'
import type { UPCOMING_EVENTS_QUERY_RESULT } from '~/sanity/sanity.types'
import { EventList } from './EventList'

type Props = {
  events: UPCOMING_EVENTS_QUERY_RESULT
}

export function EventMonthGroups({ events }: Props) {
  const groups = groupByMonth(events, (event) => event.start)
  return (
    <div data-testid="event-month-groups" className="space-y-10">
      {groups.map((group) => (
        <section key={group.month} aria-label={group.month}>
          <h2 className="mb-2 border-b-2 border-seegrund pb-1 text-2xl">{group.month}</h2>
          <EventList events={group.entries} />
        </section>
      ))}
    </div>
  )
}
