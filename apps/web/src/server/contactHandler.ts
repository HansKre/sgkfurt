import { buildContactMail } from '~/lib/contactMail'
import { type ContactSubmission, MIN_FILL_TIME_MS } from '~/lib/contactSchema'

export type ContactResult =
  { ok: true } | { ok: false; reason: 'rate-limited' | 'too-fast' | 'send-failed' }

export type MailMessage = {
  to: string
  replyTo: string
  subject: string
  text: string
  html: string
}

export type ContactDeps = {
  ip: string
  now: number
  isAllowed: (key: string) => boolean
  getRecipient: () => Promise<string>
  sendMail: (message: MailMessage) => Promise<void>
  log: (message: string, error?: unknown) => void
}

export async function handleContactSubmission(
  submission: ContactSubmission,
  deps: ContactDeps,
): Promise<ContactResult> {
  // Honeypot gefüllt: Bot. Erfolg vortäuschen, nichts senden.
  if (submission.website.trim() !== '') {
    deps.log('Kontaktformular: Honeypot ausgelöst')
    return { ok: true }
  }

  if (deps.now - submission.startedAt < MIN_FILL_TIME_MS) {
    return { ok: false, reason: 'too-fast' }
  }

  if (!deps.isAllowed(deps.ip)) {
    return { ok: false, reason: 'rate-limited' }
  }

  const mail = buildContactMail(submission.values)
  try {
    const to = await deps.getRecipient()
    await deps.sendMail({ to, replyTo: submission.values.email, ...mail })
    return { ok: true }
  } catch (error) {
    deps.log('Kontaktformular: Versand fehlgeschlagen', error)
    return { ok: false, reason: 'send-failed' }
  }
}
