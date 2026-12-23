import { CalendarDays } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { de } from 'react-day-picker/locale'
import 'react-day-picker/style.css'
import { cn } from '~/lib/cn'
import {
  EARLIEST_BIRTH_YEAR,
  formatGermanDate,
  maskGermanDate,
  parseGermanDate,
} from '~/lib/germanDate'
import { FormField } from './FormField'
import { describedBy, inputClasses } from './inputStyles'

type Props = {
  id: string
  name: string
  label: string
  /** Datum als „TT.MM.JJJJ“. */
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  error?: string
  hint?: string
  required?: boolean
  autoComplete?: string
}

/** Datum tippen (Punkte werden ergänzt) oder im Kalender mit Monats-/Jahresauswahl wählen. */
export function DateField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  required,
  autoComplete,
}: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const pickerId = `${id}-kalender`

  useEffect(() => {
    if (!open) return
    const close = () => {
      setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      inputRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const selected = parseGermanDate(value) ?? undefined
  const today = new Date()

  return (
    <FormField id={id} label={label} error={error} hint={hint} required={required}>
      <div ref={rootRef} data-testid="date-field" className="relative">
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          inputMode="numeric"
          placeholder="TT.MM.JJJJ"
          maxLength={10}
          value={value}
          autoComplete={autoComplete}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, error, hint)}
          onChange={(event) => {
            onChange(maskGermanDate(event.target.value))
          }}
          onBlur={onBlur}
          className={cn(inputClasses(Boolean(error)), 'pr-14')}
        />
        <button
          type="button"
          aria-label={open ? 'Kalender schließen' : 'Datum im Kalender wählen'}
          aria-expanded={open}
          aria-controls={pickerId}
          onClick={() => {
            setOpen((current) => !current)
          }}
          className="absolute top-1/2 right-1 flex size-11 -translate-y-1/2 items-center justify-center rounded-control text-seegrund hover:bg-kiesgrau"
        >
          <CalendarDays aria-hidden className="size-5" />
        </button>
        {open ? (
          <div
            id={pickerId}
            role="dialog"
            aria-label={`${label} wählen`}
            data-testid="date-picker"
            className="absolute top-full left-0 z-30 mt-2 rounded-image bg-white p-3 shadow-lg ring-1 ring-kiesgrau-dunkel"
          >
            <DayPicker
              mode="single"
              locale={de}
              captionLayout="dropdown"
              reverseYears
              startMonth={new Date(EARLIEST_BIRTH_YEAR, 0)}
              endMonth={today}
              disabled={{ after: today }}
              selected={selected}
              defaultMonth={selected ?? new Date(today.getFullYear() - 30, today.getMonth())}
              // Vom Nutzer geöffneter Dialog: Fokus gehört in den Kalender (WAI-ARIA Dialog-Muster).
              // eslint-disable-next-line jsx-a11y/no-autofocus
              autoFocus
              onSelect={(date) => {
                if (!date) return
                onChange(formatGermanDate(date))
                setOpen(false)
                inputRef.current?.focus()
              }}
            />
          </div>
        ) : null}
      </div>
    </FormField>
  )
}
