import { describe, expect, it } from 'vitest'
import { type ContactFormValues, EMPTY_CONTACT_FORM, contactFormSchema } from './contactSchema'

const valid: ContactFormValues = {
  ...EMPTY_CONTACT_FORM,
  name: 'Erika Muster',
  email: 'erika@example.org',
  membershipType: 'ordentlich',
  address: 'Seestraße 1, 72138 Kirchentellinsfurt',
  privacy: true,
}

const issuePaths = (values: ContactFormValues) =>
  contactFormSchema.safeParse(values).error?.issues.map((issue) => issue.path.join('.')) ?? []

describe('contactFormSchema', () => {
  it('accepts a complete membership request', () => {
    expect(contactFormSchema.safeParse(valid).success).toBe(true)
  })

  it('requires membership type and address for membership requests', () => {
    expect(issuePaths({ ...valid, membershipType: '', address: '' })).toEqual([
      'membershipType',
      'address',
    ])
  })

  it('requires a message for questions', () => {
    expect(issuePaths({ ...valid, type: 'frage', message: '' })).toEqual(['message'])
  })

  it('requires privacy consent', () => {
    expect(issuePaths({ ...valid, privacy: false })).toEqual(['privacy'])
  })

  it('rejects invalid email and phone', () => {
    expect(issuePaths({ ...valid, email: 'nope', phone: 'abc' })).toEqual(['email', 'phone'])
  })
})
