import { compactIban, formatIban } from '~/lib/iban'
import { CopyButton } from './CopyButton'

type Props = {
  holder: string | null
  iban: string
  bic: string | null
  bankName: string | null
}

export function IbanCard({ holder, iban, bic, bankName }: Props) {
  return (
    <div data-testid="iban-card" className="max-w-xl rounded-image bg-seegrund p-6 text-white">
      <dl className="space-y-3">
        {holder ? <IbanRow label="Kontoinhaber" value={holder} /> : null}
        <div>
          <dt className="text-sm text-kiesgrau">IBAN</dt>
          <dd className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xl tracking-wide text-wimpel">{formatIban(iban)}</span>
            <CopyButton value={compactIban(iban)} label="IBAN kopieren" />
          </dd>
        </div>
        {bic ? <IbanRow label="BIC" value={bic} /> : null}
        {bankName ? <IbanRow label="Bank" value={bankName} /> : null}
      </dl>
    </div>
  )
}

type RowProps = {
  label: string
  value: string
}

function IbanRow({ label, value }: RowProps) {
  return (
    <div data-testid="iban-row">
      <dt className="text-sm text-kiesgrau">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  )
}
