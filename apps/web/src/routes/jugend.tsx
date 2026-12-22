import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { DownloadList } from '~/components/downloads/DownloadList'
import { PageHeader } from '~/components/ui/PageHeader'
import { LinkButton } from '~/components/ui/LinkButton'
import { Section } from '~/components/ui/Section'
import { pageHead } from '~/lib/head'
import { downloadsQuery, pageQuery } from '~/queries/content'

export const Route = createFileRoute('/jugend')({
  loader: async ({ context }) => {
    const [page] = await Promise.all([
      context.queryClient.query({ ...pageQuery('jugend'), staleTime: 'static' }),
      context.queryClient.query({ ...pageQuery('ferienprogramm'), staleTime: 'static' }),
      context.queryClient.query({ ...downloadsQuery('jugend'), staleTime: 'static' }),
    ])
    return page
  },
  head: ({ loaderData }) =>
    pageHead({
      title: 'Jugend & Kindersegeln',
      description:
        loaderData?.seo?.description ??
        'Kindersegeln jeden Freitag, Ferienprogramm und Schnuppersegeln am Baggersee Kirchentellinsfurt.',
      path: '/jugend',
      image: loaderData?.heroImage,
    }),
  component: YouthPage,
})

function YouthPage() {
  const { data: page } = useSuspenseQuery(pageQuery('jugend'))
  const { data: holidayPage } = useSuspenseQuery(pageQuery('ferienprogramm'))
  const { data: downloads } = useSuspenseQuery(downloadsQuery('jugend'))
  return (
    <div data-testid="youth-page">
      <PageHeader
        title={page?.title ?? 'Jugend & Kindersegeln'}
        intro={page?.intro ?? 'Kindersegeln jeden Freitag ab 15:30 Uhr während der Saison.'}
      >
        <div className="mb-6">
          <LinkButton to="/mitmachen" search={{ anliegen: 'schnuppersegeln' }}>
            Schnuppersegeln anfragen
          </LinkButton>
        </div>
      </PageHeader>
      <Section>
        <CmsPageBody page={page} />
      </Section>
      {holidayPage ? (
        <Section title={holidayPage.title} titleId="ferienprogramm" tone="white">
          {holidayPage.intro ? (
            <p className="mb-6 max-w-prose text-lg">{holidayPage.intro}</p>
          ) : null}
          <CmsPageBody page={holidayPage} />
        </Section>
      ) : null}
      {downloads.length > 0 ? (
        <Section title="Zum Herunterladen" titleId="downloads">
          <DownloadList downloads={downloads} />
        </Section>
      ) : null}
    </div>
  )
}
