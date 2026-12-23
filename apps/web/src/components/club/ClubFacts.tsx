type Fact = {
  value: string
  label: string
}

const FACTS: Fact[] = [
  { value: '1969', label: 'gegründet' },
  { value: '1200 × 250\u00a0m', label: 'Baggersee' },
  { value: '5\u00a0m', label: 'maximale Tiefe' },
  { value: '1.3.–31.10.', label: 'Segelsaison' },
]

export function ClubFacts() {
  return (
    <dl data-testid="club-facts" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {FACTS.map((fact) => (
        <div key={fact.label} className="rounded-image bg-seegrund p-4 text-white">
          <dt className="text-sm text-kiesgrau">{fact.label}</dt>
          <dd className="font-display text-2xl font-bold text-balance text-wimpel sm:text-3xl">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
