import { CalendarPlus } from 'lucide-react'
import { ExternalLinkButton } from '~/components/ui/LinkButton'
import { CALENDAR_FEED_PATH } from '~/lib/events'

type Props = {
  siteUrl: string
}

/** Kalender-Abo per webcal: – funktioniert mit iPhone, Android (Google) und Outlook. */
export function CalendarSubscribe({ siteUrl }: Props) {
  const httpsUrl = new URL(CALENDAR_FEED_PATH, siteUrl).toString()
  const webcalUrl = httpsUrl.replace(/^https?:/, 'webcal:')
  return (
    <aside
      data-testid="calendar-subscribe"
      className="rounded-image bg-seegrund p-6 text-white"
      aria-labelledby="kalender-abo"
    >
      <h2 id="kalender-abo" className="text-2xl text-wimpel">
        Termine im eigenen Kalender
      </h2>
      <p className="mt-2">
        Abonniere den Vereinskalender – neue Termine erscheinen automatisch auf deinem Handy.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <ExternalLinkButton href={webcalUrl} data-umami-event="kalender-abonniert">
          <CalendarPlus aria-hidden className="size-5" /> Kalender abonnieren
        </ExternalLinkButton>
      </div>
      <p className="mt-4 text-sm text-kiesgrau">
        Adresse zum manuellen Hinzufügen:{' '}
        <span className="block font-mono break-all select-all">{httpsUrl}</span>
      </p>
    </aside>
  )
}
