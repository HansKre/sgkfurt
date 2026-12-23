import { Sailboat, Users } from 'lucide-react'
import type { BOATS_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  boats: BOATS_QUERY_RESULT
}

export function BoatList({ boats }: Props) {
  return (
    <ul data-testid="boat-list" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
    <li
      data-testid="boat-item"
      className="flex items-start gap-3 rounded-image bg-kiesgrau/50 p-5 ring-1 ring-kiesgrau-dunkel/60"
    >
      <Sailboat aria-hidden className="mt-1 size-6 shrink-0 text-wassertiefe" />
      <div className="min-w-0">
        <h3 className="font-display text-2xl font-semibold text-seegrund">
          {boat.name}
          {boat.count > 1 ? (
            <span className="font-sans text-base font-normal text-tinte-leise">
              {' '}
              · {boat.count}×
            </span>
          ) : null}
        </h3>
        {boat.nickname ? <p className="text-sm text-tinte-leise">„{boat.nickname}“</p> : null}
        <BoatFacts crew={boat.crew} suitableFor={boat.suitableFor} />
        {boat.description ? <p className="mt-2 text-pretty">{boat.description}</p> : null}
      </div>
    </li>
  )
}

type FactsProps = {
  crew: string | null
  suitableFor: string | null
}

function BoatFacts({ crew, suitableFor }: FactsProps) {
  if (!crew && !suitableFor) return null
  return (
    <ul data-testid="boat-facts" className="mt-2 flex flex-wrap gap-2 text-sm">
      {crew ? (
        <li className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-semibold text-seegrund">
          <Users aria-hidden className="size-3.5" /> {crew}
        </li>
      ) : null}
      {suitableFor ? (
        <li className="rounded-full bg-wimpel px-2.5 py-0.5 font-semibold text-seegrund">
          {suitableFor}
        </li>
      ) : null}
    </ul>
  )
}
