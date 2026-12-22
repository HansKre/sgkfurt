import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '~/components/common/EmptyState'
import { DownloadList } from '~/components/downloads/DownloadList'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead } from '~/lib/head'
import { downloadsQuery } from '~/queries/content'

export const Route = createFileRoute('/anleitungen')({
  loader: ({ context }) =>
    context.queryClient.query({ ...downloadsQuery('anleitung'), staleTime: 'static' }),
  head: () =>
    pageHead({
      title: 'Anleitungen',
      description: 'Aufbauanleitungen für die Vereinsboote der SGK als PDF.',
      path: '/anleitungen',
    }),
  component: ManualsPage,
})

function ManualsPage() {
  const { data: downloads } = useSuspenseQuery(downloadsQuery('anleitung'))
  return (
    <div data-testid="manuals-page">
      <PageHeader title="Anleitungen" intro="Aufbauanleitungen für unsere Vereinsboote." />
      <Container className="py-12">
        {downloads.length > 0 ? (
          <DownloadList downloads={downloads} />
        ) : (
          <EmptyState message="Noch keine Anleitungen hochgeladen." />
        )}
      </Container>
    </div>
  )
}
