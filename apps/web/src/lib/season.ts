export type SeasonStatus = { kind: 'open'; closesOn: Date } | { kind: 'closed'; opensOn: Date }

/**
 * Befahrungsverbot des Baggersees aus Naturschutzgründen: 1. November bis einschließlich 28./29. Februar.
 */
export function getSeasonStatus(now: Date): SeasonStatus {
  const year = now.getFullYear()
  const month = now.getMonth() // 0-basiert

  if (month >= 10) {
    return { kind: 'closed', opensOn: new Date(year + 1, 2, 1) }
  }
  if (month <= 1) {
    return { kind: 'closed', opensOn: new Date(year, 2, 1) }
  }
  return { kind: 'open', closesOn: new Date(year, 10, 1) }
}
