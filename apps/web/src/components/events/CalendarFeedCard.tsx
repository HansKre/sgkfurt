import { CalendarPlus, Download } from 'lucide-react'
import { CopyButton } from '~/components/donation/CopyButton'
import { ExternalLinkButton } from '~/components/ui/LinkButton'
import { CALENDAR_FEED_PATH, calendarFeedUrls } from '~/lib/events'

type Props = {
  siteUrl: string
}

/** Adresse des Kalender-Abos mit Kopieren, Abonnieren und einmaligem Download. */
export function CalendarFeedCard({ siteUrl }: Props) {
  const { httpsUrl, webcalUrl } = calendarFeedUrls(siteUrl)
  return (
    <div
      data-testid="calendar-feed-card"
      className="max-w-xl rounded-image bg-seegrund p-6 text-white"
    >
      <p className="text-sm text-kiesgrau">Kalender-Adresse</p>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <span
          data-testid="calendar-feed-url"
          className="min-w-0 font-mono break-all text-wimpel select-all"
        >
          {httpsUrl}
        </span>
        <CopyButton value={httpsUrl} label="Adresse kopieren" />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <ExternalLinkButton href={webcalUrl} data-umami-event="kalender-abonniert">
          <CalendarPlus aria-hidden className="size-5" /> Jetzt abonnieren
        </ExternalLinkButton>
        <ExternalLinkButton
          href={CALENDAR_FEED_PATH}
          download="sgk-termine.ics"
          variant="secondary"
          className="bg-white/10 hover:bg-white/20"
          data-umami-event="kalender-heruntergeladen"
        >
          <Download aria-hidden className="size-5" /> Als Datei herunterladen
        </ExternalLinkButton>
      </div>
    </div>
  )
}
