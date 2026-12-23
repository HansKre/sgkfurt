import { cn } from '~/lib/cn'

type Fact = {
  value: string
  label: string
}

type Props = {
  memberCount: number | null | undefined
}

const buildFacts = (memberCount: Props['memberCount']): Fact[] => [
  { value: '1969', label: 'gegründet' },
  ...(memberCount ? [{ value: String(memberCount), label: 'Mitglieder' }] : []),
  { value: '1200 × 250\u00a0m', label: 'Baggersee' },
  { value: '5\u00a0m', label: 'maximale Tiefe' },
  { value: '1.3.–31.10.', label: 'Segelsaison' },
]

export function ClubFacts({ memberCount }: Props) {
  const facts = buildFacts(memberCount)
  const isOdd = facts.length % 2 === 1
  return (
    <dl
      data-testid="club-facts"
      className={cn(
        'grid grid-cols-2 gap-4',
        isOdd ? 'sm:grid-cols-3 lg:grid-cols-5' : 'lg:grid-cols-4',
      )}
    >
      {facts.map((fact) => (
        <div
          key={fact.label}
          className={cn(
            'rounded-image bg-seegrund p-4 text-white',
            isOdd && 'last:col-span-2 sm:last:col-span-1',
          )}
        >
          <dt className="text-sm text-kiesgrau">{fact.label}</dt>
          <dd
            className={cn(
              'font-display text-2xl font-bold text-balance text-wimpel sm:text-3xl',
              isOdd && 'lg:text-2xl',
            )}
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
