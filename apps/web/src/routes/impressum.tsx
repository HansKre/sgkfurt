import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '~/components/content/LegalPage'
import { pageHead } from '~/lib/head'
import { pageQuery } from '~/queries/content'

export const Route = createFileRoute('/impressum')({
  loader: ({ context }) =>
    context.queryClient.query({ ...pageQuery('impressum'), staleTime: 'static' }),
  head: () => pageHead({ title: 'Impressum', path: '/impressum' }),
  component: ImprintPage,
})

function ImprintPage() {
  const { data: page } = useSuspenseQuery(pageQuery('impressum'))
  return <LegalPage page={page} fallbackTitle="Impressum" />
}
