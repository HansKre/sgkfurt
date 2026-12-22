import { cn } from '~/lib/cn'
import { errorId, hintId } from './FormField'

export function inputClasses(hasError: boolean) {
  return cn(
    'w-full rounded-control border bg-white px-3 py-2.5 text-base text-tinte',
    hasError ? 'border-startflagge' : 'border-kiesgrau-dunkel focus:border-seegrund',
  )
}

export function describedBy(id: string, error?: string, hint?: string) {
  const ids = [hint ? hintId(id) : null, error ? errorId(id) : null].filter(Boolean)
  return ids.length > 0 ? ids.join(' ') : undefined
}
