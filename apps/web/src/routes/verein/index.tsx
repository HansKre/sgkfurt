import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Users } from 'lucide-react'
import { BoatList } from '~/components/club/BoatList'
import { ClubFacts } from '~/components/club/ClubFacts'
import { LinkList } from '~/components/club/LinkList'
import { SiteMap } from '~/components/club/SiteMap'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { PageHeader } from '~/components/ui/PageHeader'
import { LinkButton } from '~/components/ui/LinkButton'
import { Section } from '~/components/ui/Section'
import { pageHead } from '~/lib/head'
import { boatsQuery, pageQuery, siteSettingsQuery } from '~/queries/content'

export const Route = createFileRoute('/verein/')({
  loader: async ({ context }) => {
    const [page] = await Promise.all([
      context.queryClient.query({ ...pageQuery('verein'), staleTime: 'static' }),
      context.queryClient.query({ ...boatsQuery(), staleTime: 'static' }),
    ])
    return page
  },
  head: ({ loaderData }) =>
    pageHead({
      title: 'Verein & Revier',
      description:
        loaderData?.seo?.description ??
        'Seit 1969 segeln wir auf dem Baggersee Kirchentellinsfurt: Revier, Vereinsboote, Lageplan und Vorstand.',
      path: '/verein',
      image: loaderData?.heroImage,
    }),
  component: ClubPage,
})

function ClubPage() {
  const { data: page } = useSuspenseQuery(pageQuery('verein'))
  const { data: boats } = useSuspenseQuery(boatsQuery())
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  return (
    <div data-testid="club-page">
      <PageHeader
        title={page?.title ?? 'Verein & Revier'}
        intro={
          page?.intro ?? 'Die Segler-Gemeinschaft Kirchentellinsfurt e. V. wurde 1969 gegründet.'
        }
      >
        <div className="mb-6">
          <LinkButton to="/verein/vorstand" variant="secondary">
            <Users aria-hidden className="size-5" /> Vorstand
          </LinkButton>
        </div>
      </PageHeader>
      <Section>
        <div className="space-y-10">
          <ClubFacts />
          <CmsPageBody page={page} />
        </div>
      </Section>
      {boats.length > 0 ? (
        <Section title="Vereinsboote" titleId="vereinsboote" tone="white">
          <p className="mb-6 max-w-prose">
            Für Mitglieder stehen auf dem SGK-Gelände vereinseigene Boote zur Verfügung. Außerdem
            haben wir einen zugelassenen Trailer, der bei Bedarf geliehen werden kann.
          </p>
          <BoatList boats={boats} />
        </Section>
      ) : null}
      <Section title="Lageplan" titleId="lageplan">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
          <SiteMap />
          {settings?.externalLinks && settings.externalLinks.length > 0 ? (
            <div>
              <h3 className="mb-3 text-xl">Wetter & Pegel</h3>
              <LinkList links={settings.externalLinks} />
            </div>
          ) : null}
        </div>
      </Section>
    </div>
  )
}
