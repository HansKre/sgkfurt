type Fee = {
  _key: string
  label: string
  annual: number | null
  admission: number | null
  note: string | null
}

type Props = {
  fees: Fee[]
  note?: string | null
}

const euro = (value: number | null) =>
  value === null
    ? '–'
    : value.toLocaleString('de-DE', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      })

export function FeeTable({ fees, note }: Props) {
  return (
    <div data-testid="fee-table" className="overflow-x-auto rounded-image bg-white shadow-sm">
      <table className="w-full text-left">
        <caption className="sr-only">Mitgliedsbeiträge</caption>
        <thead className="border-b-2 border-seegrund text-sm text-tinte-leise">
          <tr>
            <th scope="col" className="px-3 py-3 sm:px-4">
              Mitglied
            </th>
            <th scope="col" className="px-3 py-3 text-right sm:px-4">
              {'Jahres\u00adbeitrag'}
            </th>
            <th scope="col" className="px-3 py-3 text-right sm:px-4">
              {'Aufnahme\u00adgebühr'}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kiesgrau">
          {fees.map((fee) => (
            <tr key={fee._key}>
              <th scope="row" className="px-3 py-3 font-semibold text-pretty sm:px-4">
                {fee.label}
                {fee.note ? (
                  <span className="block text-sm font-normal text-tinte-leise">{fee.note}</span>
                ) : null}
              </th>
              <td className="px-3 py-3 text-right font-display text-xl font-bold whitespace-nowrap text-seegrund tabular-nums sm:px-4 sm:text-2xl">
                {euro(fee.annual)}
              </td>
              <td className="px-3 py-3 text-right whitespace-nowrap tabular-nums sm:px-4">
                {euro(fee.admission)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {note ? (
        <p className="border-t border-kiesgrau px-4 py-3 text-sm text-tinte-leise">{note}</p>
      ) : null}
    </div>
  )
}
