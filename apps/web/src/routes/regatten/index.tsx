import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '~/components/common/EmptyState'
import { RegattaTable } from '~/components/regatta/RegattaTable'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead } from '~/lib/head'
import { regattaListQuery } from '~/queries/content'

export const Route = createFileRoute('/regatten/')({
  loader: ({ context }) =>
    context.queryClient.query({ ...regattaListQuery(), staleTime: 'static' }),
  head: () =>
    pageHead({
      title: 'Regatten',
      description:
        'Ergebnisse von An- und Absegeln auf dem Baggersee Kirchentellinsfurt seit 2015.',
      path: '/regatten',
    }),
  component: RegattaListPage,
})

function RegattaListPage() {
  const { data: regattas } = useSuspenseQuery(regattaListQuery())
  return (
    <div data-testid="regatta-list-page">
      <PageHeader
        title="Regatten"
        intro="Zweimal im Jahr wird es ernst: zum Ansegeln im Frühjahr und zum Absegeln im Herbst."
      />
      <Container className="py-12">
        {regattas.length > 0 ? (
          <RegattaTable regattas={regattas} />
        ) : (
          <EmptyState message="Noch keine Ergebnisse eingetragen." />
        )}
      </Container>
    </div>
  )
}
