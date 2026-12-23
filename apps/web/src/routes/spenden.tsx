import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { CmsSections } from '~/components/content/CmsSections'
import { IbanCard } from '~/components/donation/IbanCard'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead } from '~/lib/head'
import { pageQuery, siteSettingsQuery } from '~/queries/content'

export const Route = createFileRoute('/spenden')({
  loader: ({ context }) =>
    context.queryClient.query({ ...pageQuery('spenden'), staleTime: 'static' }),
  head: ({ loaderData }) =>
    pageHead({
      title: 'Spenden',
      description:
        loaderData?.seo?.description ??
        'Unterstütze die Jugendarbeit und die Vereinsboote der Segler-Gemeinschaft Kirchentellinsfurt.',
      path: '/spenden',
    }),
  component: DonationPage,
})

function DonationPage() {
  const { data: page } = useSuspenseQuery(pageQuery('spenden'))
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  return (
    <div data-testid="donation-page">
      <PageHeader
        title={page?.title ?? 'Spenden'}
        intro={page?.intro ?? 'Jede Spende hilft unserer Jugendarbeit und den Vereinsbooten.'}
      />
      <Container className="space-y-10 py-12">
        {settings?.iban ? (
          <IbanCard
            holder={settings.bankAccountHolder}
            iban={settings.iban}
            bic={settings.bic}
            bankName={settings.bankName}
          />
        ) : null}
        <CmsPageBody page={page} />
      </Container>
      <CmsSections page={page} />
    </div>
  )
}
