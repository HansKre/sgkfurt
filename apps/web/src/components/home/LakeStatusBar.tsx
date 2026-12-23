import { Link } from '@tanstack/react-router'
import { CalendarDays, Waves } from 'lucide-react'
import { formatDate, formatShortDate, formatTime } from '~/lib/date'
import { getSeasonStatus } from '~/lib/season'
import { cn } from '~/lib/cn'
import type {
  SITE_SETTINGS_QUERY_RESULT,
  UPCOMING_EVENTS_QUERY_RESULT,
} from '~/sanity/sanity.types'
import { Container } from '~/components/ui/Container'

type SeasonSettings = Pick<
  NonNullable<SITE_SETTINGS_QUERY_RESULT>,
  'seasonStatusEnabled' | 'seasonStatusTitle' | 'seasonStatusText'
>

type Props = {
  nextEvent: UPCOMING_EVENTS_QUERY_RESULT[number] | undefined
  now: Date
  season: SeasonSettings | null | undefined
}

/** „Seestatus“: Saison bzw. Winterruhe (im Studio abschaltbar) und der nächste Termin. */
export function LakeStatusBar({ nextEvent, now, season }: Props) {
  const showSeason = season?.seasonStatusEnabled !== false
  return (
    <div data-testid="lake-status-bar" className="bg-seegrund text-white">
      <Container className={cn('grid gap-4 py-5', showSeason && 'md:grid-cols-2 md:gap-10')}>
        {showSeason ? (
          <SeasonStatus
            now={now}
            title={season?.seasonStatusTitle ?? null}
            text={season?.seasonStatusText ?? null}
          />
        ) : null}
        <NextEvent event={nextEvent} />
      </Container>
    </div>
  )
}

type SeasonProps = {
  now: Date
  title: string | null
  text: string | null
}

function SeasonStatus({ now, title, text }: SeasonProps) {
  return (
    <p data-testid="season-status" className="flex items-start gap-3">
      <Waves aria-hidden className="mt-0.5 size-6 shrink-0 text-wimpel" />
      {title || text ? (
        <CustomSeasonText title={title} text={text} />
      ) : (
        <AutoSeasonText now={now} />
      )}
    </p>
  )
}

type CustomProps = {
  title: string | null
  text: string | null
}

function CustomSeasonText({ title, text }: CustomProps) {
  return (
    <span data-testid="season-status-custom">
      {title ? <strong className="text-wimpel">{title}</strong> : null}
      {title && text ? ' ' : null}
      {text}
    </span>
  )
}

type AutoProps = {
  now: Date
}

function AutoSeasonText({ now }: AutoProps) {
  const status = getSeasonStatus(now)
  return status.kind === 'open' ? (
    <span>
      <strong className="text-wimpel">Saison läuft.</strong> Segeln erlaubt bis{' '}
      {formatDate(status.lastDay)}.
    </span>
  ) : (
    <span>
      <strong className="text-wimpel">Winterruhe.</strong> Der See ist aus Naturschutzgründen
      gesperrt – Saisonstart am {formatDate(status.opensOn)}.
    </span>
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
        <span className="-ml-1 overflow-x-clip pl-1">
          <strong className="text-wimpel">Nächster Termin:</strong> {event.title},{' '}
          <span className="whitespace-nowrap">
            {formatShortDate(event.start)}
            {event.allDay ? '' : `, ${formatTime(event.start)}\u00a0Uhr`}
            <span aria-hidden className="inline-block w-[0.9em]" />
          </span>{' '}
          <AllEventsLink />
        </span>
      ) : (
        <span>Aktuell sind keine Termine eingetragen.</span>
      )}
    </p>
  )
}

/**
 * Trenner „·“ sitzt links außerhalb des Links (Platz schafft der Abstandhalter nach der Uhrzeit). Bricht der Link in eine eigene Zeile um,
 * liegt der Trenner vor dem Zeilenanfang und wird vom `overflow-x-clip` des Elternelements abgeschnitten.
 */
function AllEventsLink() {
  return (
    <span
      data-testid="all-events-link"
      className="relative inline-block whitespace-nowrap before:absolute before:right-full before:pr-[0.45em] before:content-['·']"
    >
      <Link to="/termine" className="text-signal underline underline-offset-4">
        Alle Termine
      </Link>
    </span>
  )
}
