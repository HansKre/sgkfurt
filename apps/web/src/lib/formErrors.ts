/** Erste lesbare Fehlermeldung aus TanStack-Form-Feldfehlern (Strings oder Standard-Schema-Issues). */
export function firstError(errors: readonly unknown[]): string | undefined {
  for (const error of errors) {
    if (typeof error === 'string' && error) return error
    if (typeof error === 'object' && error !== null && 'message' in error) {
      const { message } = error
      if (typeof message === 'string' && message) return message
    }
  }
  return undefined
}
