import { Mail, Phone } from 'lucide-react'
import { SanityImage } from '~/components/media/SanityImage'
import type { BOARD_MEMBERS_QUERY_RESULT } from '~/sanity/sanity.types'

/** 4rem-Avatar bei 1×/2×/3× Pixeldichte. */
const AVATAR_WIDTHS = [72, 144, 216] as const

type Props = {
  member: BOARD_MEMBERS_QUERY_RESULT[number]
}

export function BoardMemberCard({ member }: Props) {
  return (
    <li
      data-testid="board-member-card"
      className="flex gap-4 rounded-image bg-white p-5 shadow-sm ring-1 ring-kiesgrau-dunkel/60"
    >
      <BoardMemberPhoto member={member} />
      <div className="min-w-0">
        <p className="text-sm text-tinte-leise">{member.role}</p>
        <p className="font-display text-2xl font-semibold text-seegrund">{member.name}</p>
        <ul className="mt-1 text-sm">
          {member.email ? (
            <li>
              <a
                href={`mailto:${member.email}`}
                className="inline-flex items-center gap-2 py-1 break-all text-signal-dunkel hover:underline"
              >
                <Mail aria-hidden className="size-4 shrink-0" /> {member.email}
              </a>
            </li>
          ) : null}
          {member.phone ? (
            <li>
              <a
                href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-2 py-1 text-signal-dunkel hover:underline"
              >
                <Phone aria-hidden className="size-4 shrink-0" /> {member.phone}
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </li>
  )
}

function BoardMemberPhoto({ member }: Props) {
  if (!member.photo?.asset) {
    return (
      <div
        data-testid="board-member-initials"
        aria-hidden
        className="flex size-16 shrink-0 items-center justify-center rounded-full bg-kiesgrau font-display text-2xl font-bold text-seegrund"
      >
        {member.name
          .split(' ')
          .filter((part) => !part.endsWith('.'))
          .map((part) => part[0])
          .slice(0, 2)
          .join('')}
      </div>
    )
  }
  return (
    <div data-testid="board-member-photo" className="size-16 shrink-0 overflow-hidden rounded-full">
      <SanityImage image={member.photo} aspectRatio={1} sizes="4rem" widths={AVATAR_WIDTHS} />
    </div>
  )
}
