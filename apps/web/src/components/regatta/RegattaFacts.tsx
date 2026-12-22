import type { ReactNode } from 'react'

type Props = {
  participants: number | null
  boats: number | null
  trophy: string | null
  youthTrophy: string | null
}

export function RegattaFacts({ participants, boats, trophy, youthTrophy }: Props) {
  return (
    <dl data-testid="regatta-facts" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <Fact label="Teilnehmer" value={participants} />
      <Fact label="Boote" value={boats} />
      <Fact label="Wanderpokal" value={trophy} />
      <Fact label="Jugendpokal" value={youthTrophy} />
    </dl>
  )
}

type FactProps = {
  label: string
  value: ReactNode
}

function Fact({ label, value }: FactProps) {
  if (value === null || value === undefined || value === '') return null
  return (
    <div data-testid="regatta-fact" className="rounded-image bg-white p-4">
      <dt className="text-sm text-tinte-leise">{label}</dt>
      <dd className="font-display text-2xl font-bold text-seegrund">{value}</dd>
    </div>
  )
}
