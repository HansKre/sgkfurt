import { CalendarPlus } from 'lucide-react'
import { LinkButton } from '~/components/ui/LinkButton'

/** Hinweis auf das Kalender-Abo; die Anleitung steht auf /kalender-abo. */
export function CalendarSubscribe() {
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
        <LinkButton to="/kalender-abo">
          <CalendarPlus aria-hidden className="size-5" /> Kalender abonnieren
        </LinkButton>
      </div>
    </aside>
  )
}
