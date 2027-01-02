import { type ContactFormValues, MEMBERSHIP_TYPES, REQUEST_TYPES } from './contactSchema'
import { escapeHtml } from './escapeHtml'

type Row = [label: string, value: string]

const formatAddress = ({ street, postalCode, city }: ContactFormValues) =>
  [street, `${postalCode} ${city}`.trim()].filter(Boolean).join('\n')

function rows(values: ContactFormValues): Row[] {
  const all: Row[] = [
    ['Anliegen', REQUEST_TYPES[values.type]],
    ['Name', values.name],
    ['E-Mail', values.email],
    ['Mobiltelefon', values.phone],
    ['Mitgliedschaft', values.membershipType ? MEMBERSHIP_TYPES[values.membershipType] : ''],
    ['Geburtsdatum', values.birthDate],
    ['Anschrift', formatAddress(values)],
    ['Nachricht', values.message],
  ]
  return all.filter(([, value]) => value.trim() !== '')
}

export function buildContactMail(values: ContactFormValues) {
  const data = rows(values)
  const subject = `[Website] ${REQUEST_TYPES[values.type]}: ${values.name}`.replace(/[\r\n]+/g, ' ')
  const text = data.map(([label, value]) => `${label}: ${value}`).join('\n')
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Verdana,sans-serif">${data
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join('')}</table>`
  return { subject, text, html }
}
