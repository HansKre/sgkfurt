import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '~/components/common/EmptyState'
import { EventList } from '~/components/events/EventList'
import { Hero } from '~/components/home/Hero'
import { LakeStatusBar } from '~/components/home/LakeStatusBar'
import { QuickLinks } from '~/components/home/QuickLinks'
import { NewsGrid } from '~/components/news/NewsGrid'
import { Section } from '~/components/ui/Section'
import { TextLink } from '~/components/ui/TextLink'
import { pageHead } from '~/lib/head'
import { SITE_DESCRIPTION } from '~/lib/site'
import { newsListQuery, siteSettingsQuery, upcomingEventsQuery } from '~/queries/content'

const HOME_EVENT_COUNT = 5
const HOME_NEWS_COUNT = 3

export const Route = createFileRoute('/')({
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.query({ ...newsListQuery(1), staleTime: 'static' }),
      context.queryClient.query({ ...upcomingEventsQuery(HOME_EVENT_COUNT), staleTime: 'static' }),
    ]),
  head: () =>
    pageHead({
      description: SITE_DESCRIPTION,
      path: '/',
    }),
  component: HomePage,
})

function HomePage() {
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  const { data: news } = useSuspenseQuery(newsListQuery(1))
  const { data: events } = useSuspenseQuery(upcomingEventsQuery(HOME_EVENT_COUNT))
  return (
    <div data-testid="home-page">
      <Hero image={settings?.heroImage} description={settings?.description ?? SITE_DESCRIPTION} />
      <LakeStatusBar nextEvent={events[0]} now={new Date()} season={settings} />
      <Section
        title="Neuigkeiten"
        titleId="neuigkeiten"
        action={<TextLink to="/neuigkeiten">Alle Neuigkeiten</TextLink>}
      >
        {news.items.length > 0 ? (
          <NewsGrid items={news.items.slice(0, HOME_NEWS_COUNT)} />
        ) : (
          <EmptyState message="Noch keine Neuigkeiten vorhanden." />
        )}
      </Section>
      <Section
        title="Demnächst"
        titleId="demnaechst"
        tone="white"
        action={<TextLink to="/termine">Alle Termine & Kalender-Abo</TextLink>}
      >
        {events.length > 0 ? (
          <EventList events={events} />
        ) : (
          <EmptyState message="Aktuell sind keine Termine eingetragen." />
        )}
      </Section>
      <Section title="Am Baggersee" titleId="am-baggersee">
        <QuickLinks />
      </Section>
    </div>
  )
}
