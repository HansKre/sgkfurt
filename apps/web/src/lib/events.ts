export type EventCategory = 'regatta' | 'arbeitseinsatz' | 'training' | 'versammlung' | 'sonstiges'

export const EVENT_CATEGORY_LABELS: Record<EventCategory, string> = {
  regatta: 'Regatta',
  arbeitseinsatz: 'Arbeitseinsatz',
  training: 'Training',
  versammlung: 'Versammlung',
  sonstiges: 'Termin',
}

export function categoryLabel(category: string | null | undefined): string {
  if (category && category in EVENT_CATEGORY_LABELS) {
    return EVENT_CATEGORY_LABELS[category as EventCategory]
  }
  return EVENT_CATEGORY_LABELS.sonstiges
}

export const CALENDAR_FEED_PATH = '/termine.ics'

/** https- und webcal-Adresse des Kalender-Feeds. */
export function calendarFeedUrls(siteUrl: string) {
  const httpsUrl = new URL(CALENDAR_FEED_PATH, siteUrl).toString()
  return { httpsUrl, webcalUrl: httpsUrl.replace(/^https?:/, 'webcal:') }
}
