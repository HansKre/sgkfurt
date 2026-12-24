import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '~/components/common/EmptyState'
import { CalendarSubscribe } from '~/components/events/CalendarSubscribe'
import { EventMonthGroups } from '~/components/events/EventMonthGroups'
import { RecurringEvents } from '~/components/events/RecurringEvents'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead, siteUrl } from '~/lib/head'
import { eventJsonLd } from '~/lib/jsonLd'
import { siteSettingsQuery, upcomingEventsQuery } from '~/queries/content'

const EVENT_LIMIT = 100

export const Route = createFileRoute('/termine')({
  loader: ({ context }) =>
    context.queryClient.query({ ...upcomingEventsQuery(EVENT_LIMIT), staleTime: 'static' }),
  head: ({ loaderData }) =>
    pageHead({
      title: 'Termine',
      description:
        'Regatten, Kindersegeln, Arbeitseinsätze und Versammlungen der SGK – auch als Kalender-Abo.',
      path: '/termine',
      jsonLd: (loaderData ?? [])
        .filter((event) => event.category === 'regatta')
        .map((event) =>
          eventJsonLd(siteUrl(), {
            title: event.title,
            start: event.start,
            end: event.end,
            location: event.location,
            description: event.note,
            path: '/termine',
          }),
        ),
    }),
  component: EventsPage,
})

function EventsPage() {
  const { data: events } = useSuspenseQuery(upcomingEventsQuery(EVENT_LIMIT))
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  return (
    <div data-testid="events-page">
      <PageHeader title="Termine" intro="Alles, was am Baggersee ansteht." />
      <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[1fr_22rem]">
        {events.length > 0 ? (
          <EventMonthGroups events={events} />
        ) : (
          <EmptyState message="Aktuell sind keine Termine eingetragen." />
        )}
        <div data-testid="events-sidebar" className="grid gap-6 lg:sticky lg:top-6 lg:self-start">
          <CalendarSubscribe siteUrl={siteUrl()} />
          <RecurringEvents items={settings?.recurringEvents} />
        </div>
      </Container>
    </div>
  )
}
