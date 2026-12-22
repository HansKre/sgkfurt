const SCALE = [
  { className: 'text-5xl', label: '5xl · 61px · Display' },
  { className: 'text-4xl', label: '4xl · 49px · H1' },
  { className: 'text-3xl', label: '3xl · 39px · H2 groß' },
  { className: 'text-2xl', label: '2xl · 31px · H2' },
  { className: 'text-xl', label: 'xl · 25px · H3' },
] as const

export function TypeScale() {
  return (
    <div data-testid="type-scale" className="space-y-4">
      {SCALE.map((step) => (
        <div key={step.className} className="flex flex-wrap items-baseline gap-4">
          <span className="w-44 shrink-0 font-mono text-sm text-tinte-leise">{step.label}</span>
          <span className={`font-display font-semibold text-seegrund ${step.className}`}>
            Ansegeln am Baggersee
          </span>
        </div>
      ))}
      <p className="max-w-prose">
        Fließtext in Atkinson Hyperlegible, 17px / 1.6. Die Windverhältnisse am See sind durch seine
        Lage im Neckartal oft schwierig – nur bei Wind aus südwestlichen oder nordöstlichen
        Richtungen hat man einigermaßen konstante Bedingungen.
      </p>
    </div>
  )
}
