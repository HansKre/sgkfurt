import { cn } from '~/lib/cn'
import type { REGATTA_DETAIL_QUERY_RESULT } from '~/sanity/sanity.types'

type Results = NonNullable<NonNullable<REGATTA_DETAIL_QUERY_RESULT>['results']>

type Props = {
  results: Results
}

/** Ergebnistafel: große Platzziffern wie an der Regatta-Tafel am Steg. */
export function ResultsBoard({ results }: Props) {
  return (
    <ol
      data-testid="results-board"
      className="divide-y divide-white/15 rounded-image bg-seegrund text-white"
    >
      {results.map((result) => (
        <ResultRow key={result._key} result={result} />
      ))}
    </ol>
  )
}

type RowProps = {
  result: Results[number]
}

function ResultRow({ result }: RowProps) {
  const podium = result.place <= 3
  return (
    <li data-testid="result-row" className="flex items-center gap-4 px-4 py-3 sm:gap-6 sm:px-6">
      <span
        aria-label={`Platz ${result.place}`}
        className={cn(
          'w-12 shrink-0 text-right font-display text-4xl leading-none font-bold tabular-nums sm:text-5xl',
          podium ? 'text-wimpel' : 'text-white/70',
        )}
      >
        {result.place}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-bold">{result.crew}</p>
        <ResultBoat result={result} />
      </div>
    </li>
  )
}

function ResultBoat({ result }: RowProps) {
  const parts = [result.boatClass, result.boatName].filter(Boolean)
  if (parts.length === 0) return null
  return <p className="text-sm text-kiesgrau">{parts.join(' · ')}</p>
}
