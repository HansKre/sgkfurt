import { FileDown } from 'lucide-react'
import type { DOWNLOADS_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  download: DOWNLOADS_QUERY_RESULT[number]
}

const formatSize = (bytes: number | null) =>
  bytes ? `${(bytes / 1024 / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB` : null

export function DownloadLink({ download }: Props) {
  if (!download.url) return null
  const meta = [download.extension?.toUpperCase(), formatSize(download.size)].filter(Boolean)
  return (
    <li data-testid="download-link">
      <a
        href={`${download.url}?dl=`}
        data-umami-event="download"
        data-umami-event-file={download.title}
        className="group flex items-start gap-4 rounded-image bg-white p-4 shadow-sm ring-1 ring-kiesgrau-dunkel/60 hover:bg-kiesgrau/40"
      >
        <FileDown aria-hidden className="mt-1 size-7 shrink-0 text-signal-dunkel" />
        <span>
          <span className="block font-bold group-hover:underline">{download.title}</span>
          {download.description ? (
            <span className="block text-sm text-tinte-leise">{download.description}</span>
          ) : null}
          {meta.length > 0 ? (
            <span className="block text-sm text-tinte-leise">{meta.join(' · ')}</span>
          ) : null}
        </span>
      </a>
    </li>
  )
}
