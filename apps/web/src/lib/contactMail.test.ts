import { describe, expect, it } from 'vitest'
import { buildContactMail } from './contactMail'
import { EMPTY_CONTACT_FORM } from './contactSchema'

describe('buildContactMail', () => {
  const mail = buildContactMail({
    ...EMPTY_CONTACT_FORM,
    type: 'frage',
    name: 'Max <script>',
    email: 'max@example.org',
    message: 'Hallo\nSegelt ihr auch im Oktober?',
    privacy: true,
  })

  it('builds a subject with request type and name', () => {
    expect(mail.subject).toBe('[Website] Allgemeine Frage: Max <script>')
  })

  it('escapes user input in html', () => {
    expect(mail.html).toContain('Max &lt;script&gt;')
    expect(mail.html).not.toContain('<script>')
  })

  it('omits empty fields', () => {
    expect(mail.text).not.toContain('Telefon')
    expect(mail.text).toContain('Nachricht: Hallo')
  })
})
