type Props = {
  value: string
  onChange: (value: string) => void
}

/** Für Menschen unsichtbares Feld; Bots füllen es aus. */
export function Honeypot({ value, onChange }: Props) {
  return (
    <div data-testid="honeypot" aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
      <label htmlFor="website">Website (bitte leer lassen)</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => {
          onChange(event.target.value)
        }}
      />
    </div>
  )
}
