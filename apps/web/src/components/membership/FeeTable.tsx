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
            <th scope="col" className="px-4 py-3">
              Mitglied
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Jahresbeitrag
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              Aufnahmegebühr
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kiesgrau">
          {fees.map((fee) => (
            <tr key={fee._key}>
              <th scope="row" className="px-4 py-3 font-semibold">
                {fee.label}
                {fee.note ? (
                  <span className="block text-sm font-normal text-tinte-leise">{fee.note}</span>
                ) : null}
              </th>
              <td className="px-4 py-3 text-right font-display text-2xl font-bold text-seegrund tabular-nums">
                {euro(fee.annual)}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{euro(fee.admission)}</td>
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
