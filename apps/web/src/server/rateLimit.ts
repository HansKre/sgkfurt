type Bucket = { count: number; resetAt: number }

/**
 * Einfaches In-Memory-Rate-Limit pro Schlüssel (IP). Auf Serverless-Instanzen nur
 * „best effort“ – zusammen mit Honeypot und Mindest-Ausfüllzeit ausreichend.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, Bucket>()

  return function isAllowed(key: string, now = Date.now()): boolean {
    const bucket = buckets.get(key)
    if (!bucket || bucket.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs })
      return true
    }
    if (bucket.count >= limit) return false
    bucket.count += 1
    return true
  }
}
