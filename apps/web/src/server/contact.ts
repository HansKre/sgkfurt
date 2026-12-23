import { createServerFn } from '@tanstack/react-start'
import { getRequestIP } from '@tanstack/react-start/server'
import { Resend } from 'resend'
import { getServerEnv } from '~/env'
import { contactSubmissionSchema } from '~/lib/contactSchema'
import { sanityFetch } from '~/sanity/fetch'
import { FORM_RECIPIENT_QUERY } from '~/sanity/queries'
import { type MailMessage, handleContactSubmission } from './contactHandler'
import { createRateLimiter } from './rateLimit'

const isAllowed = createRateLimiter(5, 60 * 60 * 1000)

async function getRecipient(): Promise<string> {
  const recipient = await sanityFetch(FORM_RECIPIENT_QUERY)
  if (!recipient) throw new Error('Empfänger Mitgliedsantrag fehlt in den Sanity-Einstellungen')
  return recipient
}

async function sendMail(message: MailMessage): Promise<void> {
  const env = getServerEnv()
  const isDev = process.env.NODE_ENV !== 'production'
  if (env.MAIL_DRY_RUN || (isDev && !env.RESEND_API_KEY)) {
    console.info('[Testmodus] Mail nicht versendet:', message.subject)
    return
  }
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY fehlt')
  const resend = new Resend(env.RESEND_API_KEY)
  const { error } = await resend.emails.send({
    from: env.MAIL_FROM,
    to: message.to,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
    html: message.html,
  })
  if (error) throw new Error(error.message)
}

export const submitContactRequest = createServerFn({ method: 'POST' })
  .validator(contactSubmissionSchema)
  .handler(({ data }) =>
    handleContactSubmission(data, {
      ip: getRequestIP({ xForwardedFor: true }) ?? 'unknown',
      now: Date.now(),
      isAllowed,
      getRecipient,
      sendMail,
      log: (message, error) => {
        console.warn(message, error)
      },
    }),
  )
