import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

type Props = {
  value: string
  label: string
}

export function CopyButton({ value, label }: Props) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      data-testid="copy-button"
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true)
          window.setTimeout(() => {
            setCopied(false)
          }, 2000)
        })
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-control bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20"
    >
      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span aria-live="polite">{copied ? 'Kopiert' : label}</span>
    </button>
  )
}
