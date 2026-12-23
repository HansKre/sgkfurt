import { useForm } from '@tanstack/react-form'
import { Link } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { Send } from 'lucide-react'
import { useState } from 'react'
import { Checkbox } from '~/components/form/Checkbox'
import { Honeypot } from '~/components/form/Honeypot'
import { SelectField } from '~/components/form/SelectField'
import { TextArea } from '~/components/form/TextArea'
import { TextField } from '~/components/form/TextField'
import { Button } from '~/components/ui/Button'
import {
  EMPTY_CONTACT_FORM,
  MEMBERSHIP_TYPES,
  REQUEST_TYPES,
  type RequestType,
  contactFormSchema,
} from '~/lib/contactSchema'
import { firstError } from '~/lib/formErrors'
import { submitContactRequest } from '~/server/contact'
import type { ContactResult } from '~/server/contactHandler'
import { ContactFormStatus } from './ContactFormStatus'

const toOptions = (record: Record<string, string>) =>
  Object.entries(record).map(([value, label]) => ({ value, label }))

const REQUEST_OPTIONS = toOptions(REQUEST_TYPES)
const MEMBERSHIP_OPTIONS = toOptions(MEMBERSHIP_TYPES)

const isRequestType = (value: string): value is RequestType => value in REQUEST_TYPES

type Props = {
  initialType?: RequestType
}

export function ContactForm({ initialType = 'mitgliedschaft' }: Props) {
  const submit = useServerFn(submitContactRequest)
  const [startedAt] = useState(() => Date.now())
  const [website, setWebsite] = useState('')
  const [result, setResult] = useState<ContactResult | null>(null)

  const form = useForm({
    defaultValues: { ...EMPTY_CONTACT_FORM, type: initialType },
    validators: { onSubmit: contactFormSchema },
    onSubmit: async ({ value, formApi }) => {
      try {
        const response = await submit({ data: { values: value, website, startedAt } })
        setResult(response)
        if (response.ok) formApi.reset()
      } catch {
        setResult({ ok: false, reason: 'send-failed' })
      }
    },
  })

  if (result?.ok) {
    return <ContactFormStatus result={result} />
  }

  return (
    <form
      data-testid="contact-form"
      noValidate
      className="relative space-y-5"
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      <Honeypot value={website} onChange={setWebsite} />
      <form.Field name="type">
        {(field) => (
          <SelectField
            id="kontakt-anliegen"
            name={field.name}
            label="Anliegen"
            required
            value={field.state.value}
            options={REQUEST_OPTIONS}
            onChange={(value) => {
              if (isRequestType(value)) field.handleChange(value)
            }}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <form.Field name="name">
          {(field) => (
            <TextField
              id="kontakt-name"
              name={field.name}
              label="Name"
              required
              autoComplete="name"
              value={field.state.value}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
              error={firstError(field.state.meta.errors)}
            />
          )}
        </form.Field>
        <form.Field name="email">
          {(field) => (
            <TextField
              id="kontakt-email"
              name={field.name}
              label="E-Mail"
              type="email"
              required
              autoComplete="email"
              value={field.state.value}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
              error={firstError(field.state.meta.errors)}
            />
          )}
        </form.Field>
      </div>
      <form.Field name="phone">
        {(field) => (
          <TextField
            id="kontakt-telefon"
            name={field.name}
            label="Telefon"
            type="tel"
            autoComplete="tel"
            hint="Optional – für Rückfragen."
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            error={firstError(field.state.meta.errors)}
          />
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.values.type}>
        {(type) =>
          type === 'mitgliedschaft' ? (
            <div data-testid="membership-fields" className="space-y-5">
              <form.Field name="membershipType">
                {(field) => (
                  <SelectField
                    id="kontakt-mitgliedschaft"
                    name={field.name}
                    label="Art der Mitgliedschaft"
                    required
                    placeholder="Bitte wählen"
                    value={field.state.value}
                    options={MEMBERSHIP_OPTIONS}
                    onChange={(value) => {
                      if (value === '' || value in MEMBERSHIP_TYPES) {
                        field.handleChange(value as typeof field.state.value)
                      }
                    }}
                    onBlur={field.handleBlur}
                    error={firstError(field.state.meta.errors)}
                  />
                )}
              </form.Field>
              <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
                <form.Field name="birthDate">
                  {(field) => (
                    <TextField
                      id="kontakt-geburtsdatum"
                      name={field.name}
                      label="Geburtsdatum"
                      type="date"
                      autoComplete="bday"
                      value={field.state.value}
                      onChange={field.handleChange}
                      onBlur={field.handleBlur}
                    />
                  )}
                </form.Field>
                <form.Field name="address">
                  {(field) => (
                    <TextField
                      id="kontakt-anschrift"
                      name={field.name}
                      label="Anschrift"
                      required
                      autoComplete="street-address"
                      value={field.state.value}
                      onChange={field.handleChange}
                      onBlur={field.handleBlur}
                      error={firstError(field.state.meta.errors)}
                    />
                  )}
                </form.Field>
              </div>
            </div>
          ) : null
        }
      </form.Subscribe>
      <form.Field name="message">
        {(field) => (
          <TextArea
            id="kontakt-nachricht"
            name={field.name}
            label="Nachricht"
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            error={firstError(field.state.meta.errors)}
          />
        )}
      </form.Field>
      <form.Field name="privacy">
        {(field) => (
          <Checkbox
            id="kontakt-datenschutz"
            name={field.name}
            checked={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            error={firstError(field.state.meta.errors)}
          >
            Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet
            werden. Mehr in der{' '}
            <Link to="/datenschutz" className="text-signal-dunkel underline">
              Datenschutzerklärung
            </Link>
            .
          </Checkbox>
        )}
      </form.Field>
      {result ? <ContactFormStatus result={result} /> : null}
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" disabled={isSubmitting} data-umami-event="formular-gesendet">
            <Send aria-hidden className="size-5" />
            {isSubmitting ? 'Wird gesendet …' : 'Absenden'}
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}
