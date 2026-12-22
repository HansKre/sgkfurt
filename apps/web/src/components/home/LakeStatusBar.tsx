import { Link } from '@tanstack/react-router'
import { CalendarDays, Waves } from 'lucide-react'
import { formatDate, formatShortDate, formatTime } from '~/lib/date'
import { getSeasonStatus } from '~/lib/season'
import type { UPCOMING_EVENTS_QUERY_RESULT } from '~/sanity/sanity.types'
import { Container } from '~/components/ui/Container'

type Props = {
  nextEvent: UPCOMING_EVENTS_QUERY_RESULT[number] | undefined
  now: Date
}

/** „Seestatus“: Saison bzw. Winterruhe und der nächste Termin. */
export function LakeStatusBar({ nextEvent, now }: Props) {
  return (
    <div data-testid="lake-status-bar" className="bg-seegrund text-white">
      <Container className="grid gap-4 py-5 md:grid-cols-2 md:gap-10">
        <SeasonStatus now={now} />
        <NextEvent event={nextEvent} />
      </Container>
    </div>
  )
}

type SeasonProps = {
  now: Date
}

function SeasonStatus({ now }: SeasonProps) {
  const status = getSeasonStatus(now)
  return (
    <p data-testid="season-status" className="flex items-start gap-3">
      <Waves aria-hidden className="mt-0.5 size-6 shrink-0 text-wimpel" />
      {status.kind === 'open' ? (
        <span>
          <strong className="text-wimpel">Saison läuft.</strong> Segeln erlaubt bis{' '}
          {formatDate(new Date(status.closesOn.getTime() - 1))}.
        </span>
      ) : (
        <span>
          <strong className="text-wimpel">Winterruhe.</strong> Der See ist aus Naturschutzgründen
          gesperrt – Saisonstart am {formatDate(status.opensOn)}.
        </span>
      )}
    </p>
  )
}

type NextEventProps = {
  event: UPCOMING_EVENTS_QUERY_RESULT[number] | undefined
}

function NextEvent({ event }: NextEventProps) {
  return (
    <p data-testid="next-event" className="flex items-start gap-3">
      <CalendarDays aria-hidden className="mt-0.5 size-6 shrink-0 text-wimpel" />
      {event ? (
        <span>
          <strong className="text-wimpel">Nächster Termin:</strong> {event.title},{' '}
          {formatShortDate(event.start)}
          {event.allDay ? '' : `, ${formatTime(event.start)} Uhr`} ·{' '}
          <Link to="/termine" className="text-signal underline underline-offset-4">
            Alle Termine
          </Link>
        </span>
      ) : (
        <span>Aktuell sind keine Termine eingetragen.</span>
      )}
    </p>
  )
}
