import { z } from 'zod'
import { isValidBirthDate } from './germanDate'
import {
  MEMBERSHIP_TYPE_KEYS,
  MEMBERSHIP_TYPES,
  REQUEST_TYPE_KEYS,
  REQUEST_TYPES,
  type MembershipType,
  type RequestType,
} from './requestTypes'

export { MEMBERSHIP_TYPES, REQUEST_TYPES, type MembershipType, type RequestType }

/** Mindestzeit zwischen Laden und Absenden – Bots sind schneller. */
export const MIN_FILL_TIME_MS = 3000

export const contactFields = z.object({
  type: z.enum(REQUEST_TYPE_KEYS),
  name: z.string().trim().min(2, 'Bitte gib deinen Namen an.').max(100),
  email: z.email('Bitte gib eine gültige E-Mail-Adresse an.').max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[\d\s+()/-]*$/, 'Bitte nur Ziffern und + ( ) / - verwenden.'),
  membershipType: z.enum(MEMBERSHIP_TYPE_KEYS).or(z.literal('')),
  birthDate: z.string().trim().max(10),
  street: z.string().trim().max(150),
  postalCode: z.string().trim().max(10),
  city: z.string().trim().max(100),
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
    if (!isValidBirthDate(value.birthDate)) {
      context.addIssue({
        code: 'custom',
        path: ['birthDate'],
        message: 'Bitte gib dein Geburtsdatum als TT.MM.JJJJ an.',
      })
    }
    if (value.street.length < 3) {
      context.addIssue({
        code: 'custom',
        path: ['street'],
        message: 'Bitte gib Straße und Hausnummer an.',
      })
    }
    if (!/^\d{5}$/.test(value.postalCode)) {
      context.addIssue({
        code: 'custom',
        path: ['postalCode'],
        message: 'Bitte gib eine fünfstellige Postleitzahl an.',
      })
    }
    if (value.city.length < 2) {
      context.addIssue({ code: 'custom', path: ['city'], message: 'Bitte gib deinen Wohnort an.' })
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
  street: '',
  postalCode: '',
  city: '',
  message: '',
  privacy: false,
}
