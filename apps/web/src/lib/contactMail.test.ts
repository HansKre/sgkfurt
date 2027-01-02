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
    expect(mail.text).not.toContain('Mobiltelefon')
    expect(mail.text).not.toContain('Anschrift')
    expect(mail.text).toContain('Nachricht: Hallo')
  })

  it('includes mobile phone number when provided', () => {
    const withPhone = buildContactMail({
      ...EMPTY_CONTACT_FORM,
      name: 'Erika Muster',
      phone: '+49 170 1234567',
    })
    expect(withPhone.text).toContain('Mobiltelefon: +49 170 1234567')
  })

  it('joins the address fields', () => {
    const membership = buildContactMail({
      ...EMPTY_CONTACT_FORM,
      name: 'Erika Muster',
      street: 'Seestraße 1',
      postalCode: '72138',
      city: 'Kirchentellinsfurt',
    })
    expect(membership.text).toContain('Anschrift: Seestraße 1\n72138 Kirchentellinsfurt')
  })
})
