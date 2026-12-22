import { z } from 'zod'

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

const requestTypeKeys = Object.keys(REQUEST_TYPES) as [RequestType, ...RequestType[]]
const membershipTypeKeys = Object.keys(MEMBERSHIP_TYPES) as [MembershipType, ...MembershipType[]]

/** Mindestzeit zwischen Laden und Absenden – Bots sind schneller. */
export const MIN_FILL_TIME_MS = 3000

export const contactFields = z.object({
  type: z.enum(requestTypeKeys),
  name: z.string().trim().min(2, 'Bitte gib deinen Namen an.').max(100),
  email: z.email('Bitte gib eine gültige E-Mail-Adresse an.').max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[\d\s+()/-]*$/, 'Bitte nur Ziffern und + ( ) / - verwenden.'),
  membershipType: z.enum(membershipTypeKeys).or(z.literal('')),
  birthDate: z.string().trim().max(10),
  address: z.string().trim().max(300),
  message: z.string().trim().max(3000, 'Die Nachricht ist zu lang.'),
  privacy: z.boolean().refine((value) => value, 'Bitte stimme der Datenverarbeitung zu.'),
})

export const contactFormSchema = contactFields.superRefine((value, context) => {
  if (value.type === 'mitgliedschaft') {
    if (value.membershipType === '') {
      context.addIssue({
        code: 'custom',
        path: ['membershipType'],
        message: 'Bitte wähle die Art der Mitgliedschaft.',
      })
    }
    if (value.address.length < 5) {
      context.addIssue({
        code: 'custom',
        path: ['address'],
        message: 'Für den Mitgliedsantrag benötigen wir deine Anschrift.',
      })
    }
  } else if (value.message.length < 5) {
    context.addIssue({
      code: 'custom',
      path: ['message'],
      message: 'Bitte schreib uns kurz, worum es geht.',
    })
  }
})

export type ContactFormValues = z.infer<typeof contactFields>

/** Payload an den Server inkl. Spam-Schutz-Feldern. */
export const contactSubmissionSchema = z.object({
  values: contactFormSchema,
  website: z.string().max(200),
  startedAt: z.number().int().positive(),
})

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  type: 'mitgliedschaft',
  name: '',
  email: '',
  phone: '',
  membershipType: '',
  birthDate: '',
  address: '',
  message: '',
  privacy: false,
}
