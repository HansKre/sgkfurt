import type { PAGE_QUERY_RESULT } from '~/sanity/sanity.types'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { EmptyState } from '~/components/common/EmptyState'
import { Prose } from './Prose'

type Props = {
  page: PAGE_QUERY_RESULT
  fallbackTitle: string
}

export function LegalPage({ page, fallbackTitle }: Props) {
  return (
    <div data-testid="legal-page">
      <PageHeader title={page?.title ?? fallbackTitle} intro={page?.intro} />
      <Container className="py-12">
        {page?.body ? (
          <Prose value={page.body} />
        ) : (
          <EmptyState message="Dieser Inhalt wird gerade gepflegt." />
        )}
      </Container>
    </div>
  )
}
