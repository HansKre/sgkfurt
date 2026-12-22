import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod/mini'
import { EmptyState } from '~/components/common/EmptyState'
import { Pagination } from '~/components/common/Pagination'
import { NewsGrid } from '~/components/news/NewsGrid'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead } from '~/lib/head'
import { newsListQuery } from '~/queries/content'

const searchSchema = z.object({
  seite: z.catch(z.optional(z.int().check(z.minimum(1))), undefined),
})

export const Route = createFileRoute('/neuigkeiten/')({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ page: search.seite ?? 1 }),
  loader: ({ context, deps }) =>
    context.queryClient.query({ ...newsListQuery(deps.page), staleTime: 'static' }),
  head: ({ match }) =>
    pageHead({
      title: 'Neuigkeiten',
      description: 'Berichte und Neuigkeiten aus der Segler-Gemeinschaft Kirchentellinsfurt.',
      path: match.search.seite ? `/neuigkeiten?seite=${match.search.seite}` : '/neuigkeiten',
    }),
  component: NewsListPage,
})

function NewsListPage() {
  const { page } = Route.useLoaderDeps()
  const { data } = useSuspenseQuery(newsListQuery(page))
  return (
    <div data-testid="news-list-page">
      <PageHeader title="Neuigkeiten" intro="Was am Baggersee los war – und was ansteht." />
      <Container className="py-12">
        {data.items.length > 0 ? (
          <NewsGrid items={data.items} />
        ) : (
          <EmptyState message="Noch keine Neuigkeiten vorhanden." />
        )}
        <Pagination page={page} pageCount={data.pageCount} />
      </Container>
    </div>
  )
}
