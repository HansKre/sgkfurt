import type { DOWNLOADS_QUERY_RESULT } from '~/sanity/sanity.types'
import { DownloadLink } from './DownloadLink'

type Props = {
  downloads: DOWNLOADS_QUERY_RESULT
}

export function DownloadList({ downloads }: Props) {
  return (
    <ul data-testid="download-list" className="grid gap-3 md:grid-cols-2">
      {downloads.map((download) => (
        <DownloadLink key={download._id} download={download} />
      ))}
    </ul>
  )
}
