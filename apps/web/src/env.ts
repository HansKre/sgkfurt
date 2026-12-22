import { z } from 'zod/mini'

const publicSchema = z.object({
  VITE_SANITY_PROJECT_ID: z._default(z.string().check(z.minLength(1)), 'placeholder'),
  VITE_SANITY_DATASET: z._default(z.string().check(z.minLength(1)), 'production'),
  VITE_SITE_URL: z._default(z.url(), 'https://www.sgkfurt.de'),
  VITE_UMAMI_WEBSITE_ID: z.optional(z.string()),
})

const serverSchema = z.object({
  RESEND_API_KEY: z.optional(z.string()),
  MAIL_FROM: z._default(z.string(), 'SGK Website <website@sgkfurt.de>'),
  /** Mails nur protokollieren (lokal, E2E). */
  MAIL_DRY_RUN: z._default(z.stringbool(), false),
})

export const publicEnv = publicSchema.parse(import.meta.env)

export function getServerEnv() {
  return serverSchema.parse(process.env)
}
