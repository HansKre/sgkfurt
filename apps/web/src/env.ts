import { z } from 'zod'

const publicSchema = z.object({
  VITE_SANITY_PROJECT_ID: z.string().min(1).default('placeholder'),
  VITE_SANITY_DATASET: z.string().min(1).default('production'),
  VITE_SITE_URL: z.url().default('https://www.sgkfurt.de'),
  VITE_UMAMI_WEBSITE_ID: z.string().optional(),
})

const serverSchema = z.object({
  RESEND_API_KEY: z.string().optional(),
  MAIL_FROM: z.string().default('SGK Website <website@sgkfurt.de>'),
  SANITY_API_VERSION: z.string().default('2026-12-01'),
})

export const publicEnv = publicSchema.parse(import.meta.env)

export function getServerEnv() {
  return serverSchema.parse(process.env)
}
