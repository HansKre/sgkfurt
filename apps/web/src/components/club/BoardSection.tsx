import { EmptyState } from '~/components/common/EmptyState'
import { Section, type SectionTone } from '~/components/ui/Section'
import type { BOARD_MEMBERS_QUERY_RESULT } from '~/sanity/sanity.types'
import { BoardMemberCard } from './BoardMemberCard'

type Props = {
  tone: SectionTone
  members: BOARD_MEMBERS_QUERY_RESULT
}

export function BoardSection({ members, tone }: Props) {
  return (
    <Section title="Vorstand" titleId="vorstand" tone={tone}>
      <p className="mb-6 max-w-prose">Deine Ansprechpartner im Verein.</p>
      {members.length > 0 ? (
        <ul data-testid="board-list" className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {members.map((member) => (
            <BoardMemberCard key={member._id} member={member} />
          ))}
        </ul>
      ) : (
        <EmptyState message="Der Vorstand wird gerade eingetragen." />
      )}
    </Section>
  )
}
