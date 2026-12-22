type Fact = {
  value: string
  label: string
}

const FACTS: Fact[] = [
  { value: '1969', label: 'gegründet' },
  { value: '1200 × 250 m', label: 'Baggersee' },
  { value: '5 m', label: 'maximale Tiefe' },
  { value: '1.3.–31.10.', label: 'Segelsaison' },
]

export function ClubFacts() {
  return (
    <dl data-testid="club-facts" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {FACTS.map((fact) => (
        <div key={fact.label} className="rounded-image bg-seegrund p-4 text-white">
          <dt className="text-sm text-kiesgrau">{fact.label}</dt>
          <dd className="font-display text-3xl font-bold text-wimpel">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
