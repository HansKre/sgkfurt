import type { HTMLAttributes, HTMLInputTypeAttribute } from 'react'
import { FormField } from './FormField'
import { describedBy, inputClasses } from './inputStyles'

type Props = {
  id: string
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  error?: string
  hint?: string
  required?: boolean
  type?: HTMLInputTypeAttribute
  autoComplete?: string
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode']
  maxLength?: number
}

export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  required,
  type = 'text',
  autoComplete,
  inputMode,
  maxLength,
}: Props) {
  return (
    <FormField id={id} label={label} error={error} hint={hint} required={required}>
      <input
        data-testid="text-field"
        id={id}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(event) => {
          onChange(event.target.value)
        }}
        onBlur={onBlur}
        className={inputClasses(Boolean(error))}
      />
    </FormField>
  )
}
