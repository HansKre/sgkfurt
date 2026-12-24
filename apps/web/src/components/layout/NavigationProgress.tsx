import { useRouterState } from '@tanstack/react-router'

/**
 * Ladebalken am oberen Rand während eines Seitenwechsels. Erscheint per CSS erst nach kurzer
 * Verzögerung, damit schnelle (vorgeladene) Wechsel nicht flackern.
 */
export function NavigationProgress() {
  const isLoading = useRouterState({ select: (state) => state.isLoading })
  if (!isLoading) return null
  return (
    <div
      data-testid="navigation-progress"
      role="progressbar"
      aria-label="Seite wird geladen"
      className="navigation-progress pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden"
    >
      <div className="navigation-progress-bar h-full w-1/3 bg-signal" />
    </div>
  )
}
