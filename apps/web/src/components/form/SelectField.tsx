import { FormField } from './FormField'
import { describedBy, inputClasses } from './inputStyles'

export type SelectOption = {
  value: string
  label: string
}

type Props = {
  id: string
  name: string
  label: string
  value: string
  options: SelectOption[]
  placeholder?: string
  onChange: (value: string) => void
  onBlur: () => void
  error?: string
  required?: boolean
}

export function SelectField({
  id,
  name,
  label,
  value,
  options,
  placeholder,
  onChange,
  onBlur,
  error,
  required,
}: Props) {
  return (
    <FormField id={id} label={label} error={error} required={required}>
      <select
        data-testid="select-field"
        id={id}
        name={name}
        value={value}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error)}
        onChange={(event) => {
          onChange(event.target.value)
        }}
        onBlur={onBlur}
        className={inputClasses(Boolean(error))}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  )
}
