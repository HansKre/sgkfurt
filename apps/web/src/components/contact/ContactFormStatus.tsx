import { CircleAlert, CircleCheck } from 'lucide-react'
import type { ContactResult } from '~/server/contactHandler'

type Props = {
  result: ContactResult
}

const ERROR_MESSAGES = {
  'rate-limited': 'Zu viele Anfragen. Bitte versuche es später noch einmal.',
  'too-fast': 'Das ging etwas zu schnell. Bitte prüfe deine Angaben und sende erneut.',
  'send-failed':
    'Die Nachricht konnte nicht gesendet werden. Bitte versuche es später oder schreib an vorstand@sgkfurt.de.',
} as const

export function ContactFormStatus({ result }: Props) {
  if (result.ok) {
    return (
      <div
        data-testid="contact-form-status"
        role="status"
        className="flex gap-3 rounded-image bg-white p-6 shadow-sm"
      >
        <CircleCheck aria-hidden className="size-7 shrink-0 text-wassertiefe" />
        <div>
          <p className="font-display text-2xl font-semibold text-seegrund">
            Danke für deine Nachricht!
          </p>
          <p className="mt-1">Wir melden uns so bald wie möglich bei dir.</p>
        </div>
      </div>
    )
  }
  return (
    <div
      data-testid="contact-form-status"
      role="alert"
      className="flex gap-3 rounded-image border border-startflagge bg-white p-4"
    >
      <CircleAlert aria-hidden className="size-6 shrink-0 text-startflagge" />
      <p>{ERROR_MESSAGES[result.reason]}</p>
    </div>
  )
}
