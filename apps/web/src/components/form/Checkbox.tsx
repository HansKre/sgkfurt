import type { ReactNode } from 'react'
import { errorId } from './FormField'

type Props = {
  id: string
  name: string
  checked: boolean
  onChange: (checked: boolean) => void
  onBlur: () => void
  error?: string
  children: ReactNode
}

export function Checkbox({ id, name, checked, onChange, onBlur, error, children }: Props) {
  return (
    <div data-testid="checkbox" className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId(id) : undefined}
          onChange={(event) => {
            onChange(event.target.checked)
          }}
          onBlur={onBlur}
          className="mt-1 size-5 shrink-0 accent-seegrund"
        />
        <label htmlFor={id}>{children}</label>
      </div>
      {error ? (
        <p id={errorId(id)} role="alert" className="text-sm font-semibold text-startflagge">
          {error}
        </p>
      ) : null}
    </div>
  )
}
