import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '~/components/content/LegalPage'
import { pageHead } from '~/lib/head'
import { pageQuery } from '~/queries/content'

export const Route = createFileRoute('/datenschutz')({
  loader: ({ context }) =>
    context.queryClient.query({ ...pageQuery('datenschutz'), staleTime: 'static' }),
  head: () => pageHead({ title: 'Datenschutzerklärung', path: '/datenschutz' }),
  component: PrivacyPage,
})

function PrivacyPage() {
  const { data: page } = useSuspenseQuery(pageQuery('datenschutz'))
  return <LegalPage page={page} fallbackTitle="Datenschutzerklärung" />
}
