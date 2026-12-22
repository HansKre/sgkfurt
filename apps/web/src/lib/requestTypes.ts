/** Ohne Zod-Import, damit Routen-Suchparameter das Client-Bundle klein halten. */
export const REQUEST_TYPES = {
  mitgliedschaft: 'Mitgliedsantrag',
  schnuppersegeln: 'Schnuppersegeln',
  frage: 'Allgemeine Frage',
} as const

export const MEMBERSHIP_TYPES = {
  ordentlich: 'Ordentliches Mitglied',
  ermaessigt: 'Schüler / Student',
  kind: 'Kind unter 18',
} as const

export type RequestType = keyof typeof REQUEST_TYPES
export type MembershipType = keyof typeof MEMBERSHIP_TYPES

export const REQUEST_TYPE_KEYS = Object.keys(REQUEST_TYPES) as [RequestType, ...RequestType[]]
export const MEMBERSHIP_TYPE_KEYS = Object.keys(MEMBERSHIP_TYPES) as [
  MembershipType,
  ...MembershipType[],
]
