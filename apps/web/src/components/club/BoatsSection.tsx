import { Section, type SectionTone } from '~/components/ui/Section'
import type { BOATS_QUERY_RESULT } from '~/sanity/sanity.types'
import { BoatList } from './BoatList'

type Props = {
  tone: SectionTone
  boats: BOATS_QUERY_RESULT
}

export function BoatsSection({ boats, tone }: Props) {
  if (boats.length === 0) return null
  return (
    <Section title="Vereinsboote" titleId="vereinsboote" tone={tone}>
      <p className="mb-6 max-w-prose">
        Für Mitglieder stehen auf dem SGK-Gelände vereinseigene Boote zur Verfügung. Außerdem haben
        wir einen zugelassenen Trailer, der bei Bedarf geliehen werden kann.
      </p>
      <BoatList boats={boats} onWhite={tone === 'white'} />
    </Section>
  )
}
