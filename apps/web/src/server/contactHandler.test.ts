import { describe, expect, it, vi } from 'vitest'
import { type ContactSubmission, EMPTY_CONTACT_FORM } from '~/lib/contactSchema'
import { type ContactDeps, handleContactSubmission } from './contactHandler'

const submission: ContactSubmission = {
  values: {
    ...EMPTY_CONTACT_FORM,
    type: 'frage',
    name: 'Erika',
    email: 'erika@example.org',
    message: 'Wann ist Ansegeln?',
    privacy: true,
  },
  website: '',
  startedAt: 1_000,
}

function deps(overrides: Partial<ContactDeps> = {}): ContactDeps {
  return {
    ip: '1.2.3.4',
    now: 10_000,
    isAllowed: () => true,
    getRecipient: () => Promise.resolve('vorstand@sgkfurt.de'),
    sendMail: vi.fn(() => Promise.resolve()),
    log: vi.fn(),
    ...overrides,
  }
}

describe('handleContactSubmission', () => {
  it('sends the mail to the configured recipient with reply-to', async () => {
    const sendMail = vi.fn(() => Promise.resolve())
    const result = await handleContactSubmission(submission, deps({ sendMail }))
    expect(result).toEqual({ ok: true })
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'vorstand@sgkfurt.de',
        replyTo: 'erika@example.org',
        subject: '[Website] Allgemeine Frage: Erika',
      }),
    )
  })

  it('silently drops honeypot submissions', async () => {
    const sendMail = vi.fn(() => Promise.resolve())
    const result = await handleContactSubmission(
      { ...submission, website: 'spam' },
      deps({ sendMail }),
    )
    expect(result).toEqual({ ok: true })
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('rejects submissions faster than the minimum fill time', async () => {
    const result = await handleContactSubmission(submission, deps({ now: 2_000 }))
    expect(result).toEqual({ ok: false, reason: 'too-fast' })
  })

  it('rejects rate limited ips', async () => {
    const result = await handleContactSubmission(submission, deps({ isAllowed: () => false }))
    expect(result).toEqual({ ok: false, reason: 'rate-limited' })
  })

  it('reports send failures', async () => {
    const result = await handleContactSubmission(
      submission,
      deps({ sendMail: () => Promise.reject(new Error('down')) }),
    )
    expect(result).toEqual({ ok: false, reason: 'send-failed' })
  })
})
