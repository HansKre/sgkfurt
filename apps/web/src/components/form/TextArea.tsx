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
  rows?: number
}

export function TextArea({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  required,
  rows = 5,
}: Props) {
  return (
    <FormField id={id} label={label} error={error} hint={hint} required={required}>
      <textarea
        data-testid="text-area"
        id={id}
        name={name}
        rows={rows}
        value={value}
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
