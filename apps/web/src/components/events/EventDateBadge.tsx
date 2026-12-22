import { formatDay, formatMonthShort } from '~/lib/date'

type Props = {
  start: string
}

/** Kalenderblatt mit großer Tageszahl (Ergebnistafel-Anmutung). */
export function EventDateBadge({ start }: Props) {
  return (
    <div
      data-testid="event-date-badge"
      aria-hidden
      className="flex w-16 shrink-0 flex-col items-center rounded-image bg-seegrund py-2 text-white"
    >
      <span className="font-display text-3xl leading-none font-bold">{formatDay(start)}</span>
      <span className="text-sm text-wimpel">{formatMonthShort(start)}</span>
    </div>
  )
}
