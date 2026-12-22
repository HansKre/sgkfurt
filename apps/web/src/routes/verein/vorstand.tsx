import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { BoardMemberCard } from '~/components/club/BoardMemberCard'
import { Breadcrumbs } from '~/components/common/Breadcrumbs'
import { EmptyState } from '~/components/common/EmptyState'
import { Container } from '~/components/ui/Container'
import { PageHeader } from '~/components/ui/PageHeader'
import { pageHead, siteUrl } from '~/lib/head'
import { breadcrumbJsonLd } from '~/lib/jsonLd'
import { boardMembersQuery } from '~/queries/content'

export const Route = createFileRoute('/verein/vorstand')({
  loader: ({ context }) =>
    context.queryClient.query({ ...boardMembersQuery(), staleTime: 'static' }),
  head: () =>
    pageHead({
      title: 'Vorstand',
      description:
        'Ansprechpartner der Segler-Gemeinschaft Kirchentellinsfurt mit E-Mail-Adressen.',
      path: '/verein/vorstand',
      jsonLd: [
        breadcrumbJsonLd(siteUrl(), [
          { name: 'Start', path: '/' },
          { name: 'Verein', path: '/verein' },
          { name: 'Vorstand', path: '/verein/vorstand' },
        ]),
      ],
    }),
  component: BoardPage,
})

function BoardPage() {
  const { data: members } = useSuspenseQuery(boardMembersQuery())
  return (
    <div data-testid="board-page">
      <PageHeader title="Vorstand" intro="Deine Ansprechpartner im Verein.">
        <Breadcrumbs items={[{ label: 'Verein', to: '/verein' }]} />
      </PageHeader>
      <Container className="py-12">
        {members.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {members.map((member) => (
              <BoardMemberCard key={member._id} member={member} />
            ))}
          </ul>
        ) : (
          <EmptyState message="Der Vorstand wird gerade eingetragen." />
        )}
      </Container>
    </div>
  )
}
