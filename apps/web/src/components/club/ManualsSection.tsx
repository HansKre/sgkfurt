import { DownloadList } from '~/components/downloads/DownloadList'
import { Section } from '~/components/ui/Section'
import type { DOWNLOADS_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  manuals: DOWNLOADS_QUERY_RESULT
}

export function ManualsSection({ manuals }: Props) {
  if (manuals.length === 0) return null
  return (
    <Section title="Anleitungen" titleId="anleitungen" tone="white">
      <p className="mb-6 max-w-prose">Aufbauanleitungen für unsere Vereinsboote.</p>
      <DownloadList downloads={manuals} />
    </Section>
  )
}
