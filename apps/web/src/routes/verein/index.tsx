import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { BoardSection } from '~/components/club/BoardSection'
import { BoatsSection } from '~/components/club/BoatsSection'
import { ClubFacts } from '~/components/club/ClubFacts'
import { ManualsSection } from '~/components/club/ManualsSection'
import { SiteMapSection } from '~/components/club/SiteMapSection'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { CmsSections } from '~/components/content/CmsSections'
import { PageHeader } from '~/components/ui/PageHeader'
import { Section } from '~/components/ui/Section'
import { pageHead } from '~/lib/head'
import {
  boardMembersQuery,
  boatsQuery,
  downloadsQuery,
  pageQuery,
  siteSettingsQuery,
} from '~/queries/content'

export const Route = createFileRoute('/verein/')({
  loader: async ({ context }) => {
    const [page] = await Promise.all([
      context.queryClient.query({ ...pageQuery('verein'), staleTime: 'static' }),
      context.queryClient.query({ ...boatsQuery(), staleTime: 'static' }),
      context.queryClient.query({ ...boardMembersQuery(), staleTime: 'static' }),
      context.queryClient.query({ ...downloadsQuery('anleitung'), staleTime: 'static' }),
    ])
    return page
  },
  head: ({ loaderData }) =>
    pageHead({
      title: 'Verein & Revier',
      description:
        loaderData?.seo?.description ??
        'Seit 1969 segeln wir auf dem Baggersee Kirchentellinsfurt: Revier, Vorstand, Vereinsboote, Lageplan und Aufbauanleitungen.',
      path: '/verein',
      image: loaderData?.heroImage,
    }),
  component: ClubPage,
})

function ClubPage() {
  const { data: page } = useSuspenseQuery(pageQuery('verein'))
  const { data: boats } = useSuspenseQuery(boatsQuery())
  const { data: members } = useSuspenseQuery(boardMembersQuery())
  const { data: manuals } = useSuspenseQuery(downloadsQuery('anleitung'))
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  return (
    <div data-testid="club-page">
      <PageHeader
        title={page?.title ?? 'Verein & Revier'}
        intro={
          page?.intro ?? 'Die Segler-Gemeinschaft Kirchentellinsfurt e. V. wurde 1969 gegründet.'
        }
      />
      <Section>
        <div className="space-y-10">
          <ClubFacts memberCount={settings?.memberCount} />
          <CmsPageBody page={page} />
        </div>
      </Section>
      <CmsSections page={page} />
      <BoardSection members={members} />
      <SiteMapSection
        links={settings?.externalLinks ?? null}
        mapLinks={settings?.mapLinks ?? null}
      />
      <BoatsSection boats={boats} />
      <ManualsSection manuals={manuals} />
    </div>
  )
}
