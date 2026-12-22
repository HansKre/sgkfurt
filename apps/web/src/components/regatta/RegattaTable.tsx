import { Link } from '@tanstack/react-router'
import { formatDate } from '~/lib/date'
import type { REGATTA_LIST_QUERY_RESULT } from '~/sanity/sanity.types'

type Props = {
  regattas: REGATTA_LIST_QUERY_RESULT
}

export function RegattaTable({ regattas }: Props) {
  return (
    <div data-testid="regatta-table" className="overflow-x-auto rounded-image bg-white shadow-sm">
      <table className="w-full text-left">
        <caption className="sr-only">Regatten und Sieger</caption>
        <thead className="border-b-2 border-seegrund text-sm text-tinte-leise">
          <tr>
            <th scope="col" className="px-4 py-3">
              Regatta
            </th>
            <th scope="col" className="px-4 py-3">
              Datum
            </th>
            <th scope="col" className="hidden px-4 py-3 sm:table-cell">
              Boote
            </th>
            <th scope="col" className="px-4 py-3">
              Sieger
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kiesgrau">
          {regattas.map((regatta) => (
            <RegattaTableRow key={regatta._id} regatta={regatta} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

type RowProps = {
  regatta: REGATTA_LIST_QUERY_RESULT[number]
}

function RegattaTableRow({ regatta }: RowProps) {
  return (
    <tr data-testid="regatta-table-row" className="hover:bg-kiesgrau/50">
      <th scope="row" className="px-4 py-3 font-semibold">
        <Link
          to="/regatten/$slug"
          params={{ slug: regatta.slug }}
          className="text-signal-dunkel underline decoration-signal/50 underline-offset-4 hover:decoration-signal"
        >
          {regatta.title}
        </Link>
      </th>
      <td className="px-4 py-3 whitespace-nowrap">
        <time dateTime={regatta.date}>{formatDate(regatta.date)}</time>
      </td>
      <td className="hidden px-4 py-3 tabular-nums sm:table-cell">{regatta.boats ?? '–'}</td>
      <td className="px-4 py-3">{regatta.winner?.crew ?? '–'}</td>
    </tr>
  )
}
