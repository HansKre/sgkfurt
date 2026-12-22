import { createServerFn } from '@tanstack/react-start'
import { getRequestIP } from '@tanstack/react-start/server'
import { Resend } from 'resend'
import { getServerEnv } from '~/env'
import { contactSubmissionSchema } from '~/lib/contactSchema'
import { sanityClient } from '~/sanity/client'
import { FORM_RECIPIENT_QUERY } from '~/sanity/queries'
import { type MailMessage, handleContactSubmission } from './contactHandler'
import { createRateLimiter } from './rateLimit'

const DEFAULT_RECIPIENT = 'vorstand@sgkfurt.de'
const isAllowed = createRateLimiter(5, 60 * 60 * 1000)

async function getRecipient(): Promise<string> {
  const recipient = await sanityClient.fetch(FORM_RECIPIENT_QUERY)
  return recipient ?? DEFAULT_RECIPIENT
}

async function sendMail(message: MailMessage): Promise<void> {
  const env = getServerEnv()
  if (!env.RESEND_API_KEY) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('RESEND_API_KEY fehlt')
    }
    console.info('[dev] Mail nicht versendet:', message.subject, '\n', message.text)
    return
  }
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
