import type { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactNode
}

export const errorId = (id: string) => `${id}-fehler`
export const hintId = (id: string) => `${id}-hinweis`

export function FormField({ id, label, error, hint, required, children }: Props) {
  return (
    <div data-testid="form-field" className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
        {required ? <span className="text-startflagge"> *</span> : null}
      </label>
      {hint ? (
        <p id={hintId(id)} className="text-sm text-tinte-leise">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={errorId(id)} role="alert" className="text-sm font-semibold text-startflagge">
          {error}
        </p>
      ) : null}
    </div>
  )
}
