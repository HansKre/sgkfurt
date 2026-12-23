import { DownloadList } from '~/components/downloads/DownloadList'
import { Section, type SectionTone } from '~/components/ui/Section'
import type { DOWNLOADS_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  tone: SectionTone
  manuals: DOWNLOADS_QUERY_RESULT
}

export function ManualsSection({ manuals, tone }: Props) {
  if (manuals.length === 0) return null
  return (
    <Section title="Anleitungen" titleId="anleitungen" tone={tone}>
      <p className="mb-6 max-w-prose">Aufbauanleitungen für unsere Vereinsboote.</p>
      <DownloadList downloads={manuals} />
    </Section>
  )
}
