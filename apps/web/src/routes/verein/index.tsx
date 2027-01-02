import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod/mini'
import { BoardSection } from '~/components/club/BoardSection'
import { ClubFacts } from '~/components/club/ClubFacts'
import { MembershipSection } from '~/components/club/MembershipSection'
import { SiteMapSection } from '~/components/club/SiteMapSection'
import { CmsPageBody } from '~/components/content/CmsPageBody'
import { CmsSections } from '~/components/content/CmsSections'
import { PageHeader } from '~/components/ui/PageHeader'
import { Section, alternatingTone, type SectionTone } from '~/components/ui/Section'
import { pageHead } from '~/lib/head'
import { REQUEST_TYPE_KEYS } from '~/lib/requestTypes'
import { boardMembersQuery, pageQuery, siteSettingsQuery } from '~/queries/content'

const searchSchema = z.object({
  anliegen: z.catch(z.optional(z.enum(REQUEST_TYPE_KEYS)), undefined),
})

export const Route = createFileRoute('/verein/')({
  validateSearch: searchSchema,
  loader: async ({ context }) => {
    const [page] = await Promise.all([
      context.queryClient.query({ ...pageQuery('verein'), staleTime: 'static' }),
      context.queryClient.query({ ...boardMembersQuery(), staleTime: 'static' }),
    ])
    return page
  },
  head: ({ loaderData }) =>
    pageHead({
      title: 'Verein & Revier',
      description:
        loaderData?.seo?.description ??
        'Seit 1969 segeln wir auf dem Baggersee Kirchentellinsfurt: Revier, Vorstand, Lageplan, Beiträge und Mitgliedschaft.',
      path: '/verein',
      image: loaderData?.heroImage,
    }),
  component: ClubPage,
})

function ClubPage() {
  const { anliegen } = Route.useSearch()
  const { data: page } = useSuspenseQuery(pageQuery('verein'))
  const { data: members } = useSuspenseQuery(boardMembersQuery())
  const { data: settings } = useSuspenseQuery(siteSettingsQuery())
  return (
    <div data-testid="club-page">
      <PageHeader title={page?.title} intro={page?.intro} />
      <Section>
        <div className="space-y-10">
          <ClubFacts memberCount={settings?.memberCount} />
          <CmsPageBody page={page} />
        </div>
      </Section>
      <CmsSections page={page} />
      <ClubSections
        firstIndex={1 + (page?.sections?.length ?? 0)}
        sections={[
          (tone) => <BoardSection key="board" members={members} tone={tone} />,
          (tone) => (
            <SiteMapSection
              key="site-map"
              siteMap={settings?.siteMap ?? null}
              links={settings?.externalLinks ?? null}
              mapLinks={settings?.mapLinks ?? null}
              tone={tone}
            />
          ),
          (tone) => (
            <MembershipSection
              key="membership"
              tone={tone}
              initialType={anliegen}
              fees={settings?.fees ?? []}
              feesNote={settings?.feesNote}
            />
          ),
        ]}
      />
    </div>
  )
}

type RenderSection = (tone: SectionTone) => React.ReactNode

type ClubSectionsProps = {
  /** Position des ersten Abschnitts auf der Seite (Einleitung = 0, dann CMS-Abschnitte). */
  firstIndex: number
  sections: (RenderSection | null)[]
}

/** Feste Vereins-Abschnitte; leere werden übersprungen, damit die Hinterlegung sauber abwechselt. */
function ClubSections({ firstIndex, sections }: ClubSectionsProps) {
  return sections
    .filter((render): render is RenderSection => render !== null)
    .map((render, index) => render(alternatingTone(firstIndex + index)))
}
