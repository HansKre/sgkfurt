import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { BoatList } from '~/components/club/BoatList'
import { EmptyState } from '~/components/common/EmptyState'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { CmsSections } from '~/components/content/CmsSections'
import { DownloadList } from '~/components/downloads/DownloadList'
import { PageHeader } from '~/components/ui/PageHeader'
import { Section, alternatingTone } from '~/components/ui/Section'
import { pageHead } from '~/lib/head'
import { boatsQuery, downloadsQuery, pageQuery } from '~/queries/content'

export const Route = createFileRoute('/vereinsboote')({
  loader: async ({ context }) => {
    const [page] = await Promise.all([
      context.queryClient.query({ ...pageQuery('vereinsboote'), staleTime: 'static' }),
      context.queryClient.query({ ...boatsQuery(), staleTime: 'static' }),
      context.queryClient.query({ ...downloadsQuery('vereinsboote'), staleTime: 'static' }),
    ])
    return page
  },
  head: ({ loaderData }) =>
    pageHead({
      title: loaderData?.title ?? 'Vereinsboote',
      description:
        loaderData?.seo?.description ??
        'Unsere vereinseigenen Boote am Baggersee Kirchentellinsfurt – vom Optimisten bis zum RS 400.',
      path: '/vereinsboote',
      image: loaderData?.heroImage,
    }),
  component: BoatsPage,
})

function BoatsPage() {
  const { data: page } = useSuspenseQuery(pageQuery('vereinsboote'))
  const { data: boats } = useSuspenseQuery(boatsQuery())
  const { data: downloads } = useSuspenseQuery(downloadsQuery('vereinsboote'))
  return (
    <div data-testid="boats-page">
      <PageHeader title={page?.title} intro={page?.intro} />
      <Section>
        <div className="space-y-10">
          {page?.body && page.body.length > 0 ? <CmsPageBody page={page} /> : null}
          {boats.length > 0 ? (
            <BoatList boats={boats} onWhite={false} />
          ) : (
            <EmptyState message="Aktuell sind keine Vereinsboote eingetragen." />
          )}
        </div>
      </Section>
      <CmsSections page={page} />
      {downloads.length > 0 ? (
        <Section
          title="Downloads"
          titleId="downloads"
          tone={alternatingTone(1 + (page?.sections?.length ?? 0))}
        >
          <DownloadList downloads={downloads} />
        </Section>
      ) : null}
    </div>
  )
}
