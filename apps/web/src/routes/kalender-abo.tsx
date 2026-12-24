import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { CmsSections } from '~/components/content/CmsSections'
import { Breadcrumbs } from '~/components/common/Breadcrumbs'
import { CalendarFeedCard } from '~/components/events/CalendarFeedCard'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead, siteUrl } from '~/lib/head'
import { pageQuery } from '~/queries/content'

export const Route = createFileRoute('/kalender-abo')({
  loader: ({ context }) =>
    context.queryClient.query({ ...pageQuery('kalender'), staleTime: 'static' }),
  head: ({ loaderData }) =>
    pageHead({
      title: 'Kalender-Abo',
      description: loaderData?.seo?.description ?? loaderData?.intro,
      path: '/kalender-abo',
    }),
  component: CalendarSubscriptionPage,
})

function CalendarSubscriptionPage() {
  const { data: page } = useSuspenseQuery(pageQuery('kalender'))
  return (
    <div data-testid="calendar-subscription-page">
      <PageHeader title={page?.title} intro={page?.intro}>
        <Breadcrumbs items={[{ label: 'Termine', to: '/termine' }]} />
      </PageHeader>
      <Container className="space-y-10 py-12">
        <CalendarFeedCard siteUrl={siteUrl()} />
        <CmsPageBody page={page} />
      </Container>
      <CmsSections page={page} />
    </div>
  )
}
