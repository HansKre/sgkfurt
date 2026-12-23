import { Link } from '@tanstack/react-router'

/** Feste Termine im Vereinsjahr, die nicht einzeln im Kalender stehen. */
export function RecurringEvents() {
  return (
    <aside
      data-testid="recurring-events"
      className="rounded-image bg-white p-6 shadow-sm"
      aria-labelledby="jedes-jahr"
    >
      <h2 id="jedes-jahr" className="text-2xl">
        Jedes Jahr
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-pretty">
        <li>Ansegel- und Absegelregatta, jeweils als Yardstickregatta.</li>
        <li>
          <Link to="/jugend" className="underline">
            Kindersegeln
          </Link>{' '}
          freitags ab 15:30&nbsp;Uhr während der Saison (nicht in den Schulferien).
        </li>
        <li>
          <Link to="/jugend" hash="ferienprogramm" className="underline">
            Ferienprogramm
          </Link>{' '}
          der Gemeinde am ersten Montag der Sommerferien.
        </li>
      </ul>
    </aside>
  )
}
