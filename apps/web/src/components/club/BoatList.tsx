import { Sailboat } from 'lucide-react'
import type { BOATS_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  boats: BOATS_QUERY_RESULT
}

export function BoatList({ boats }: Props) {
  return (
    <ul data-testid="boat-list" className="grid gap-3 sm:grid-cols-2">
      {boats.map((boat) => (
        <BoatItem key={boat._id} boat={boat} />
      ))}
    </ul>
  )
}

type ItemProps = {
  boat: BOATS_QUERY_RESULT[number]
}

function BoatItem({ boat }: ItemProps) {
  return (
    <li data-testid="boat-item" className="flex items-start gap-3 rounded-image bg-white p-4">
      <Sailboat aria-hidden className="mt-0.5 size-6 shrink-0 text-wassertiefe" />
      <div>
        <p className="font-bold">
          {boat.name}
          {boat.count > 1 ? (
            <span className="font-normal text-tinte-leise"> · {boat.count}×</span>
          ) : null}
        </p>
        {boat.nickname ? <p className="text-sm text-tinte-leise">„{boat.nickname}“</p> : null}
        {boat.description ? <p className="mt-1 text-sm">{boat.description}</p> : null}
      </div>
    </li>
  )
}
