import { LockIcon } from '@sanity/icons/Lock'
import { defineField, defineType } from 'sanity'
import { StableDocumentLinkInput } from '../../components/StableDocumentLinkInput'
import {
  MEMBER_DOCUMENT_MAX_BYTES,
  MEMBER_DOCUMENT_SLUG_RE,
  normalizeDocumentSlug,
} from '../../lib/validation'

export const memberDocument = defineType({
  name: 'memberDocument',
  title: 'Mitgliedsdokument',
  type: 'document',
  icon: LockIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Dokumentname',
      description: 'Z. B. „Mitgliedsantrag“ oder „SEPA-Lastschriftmandat“.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Stabiler Link-Name',
      description:
        'Bestimmt den dauerhaften Link (z. B. „mitgliedsantrag“). Nach dem Verschicken möglichst nicht mehr ändern.',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: normalizeDocumentSlug,
      },
      components: {
        input: StableDocumentLinkInput,
      },
      validation: (rule) =>
        rule.required().custom((val) => {
          const current = val?.current
          if (!current) return true
          return MEMBER_DOCUMENT_SLUG_RE.test(current)
            ? true
            : 'Nur Kleinbuchstaben (a–z), Ziffern und Bindestriche verwenden.'
        }),
    }),
    defineField({
      name: 'file',
      title: 'Datei',
      description:
        'Aktuelle Version des Dokuments (max. 5 MB). Zum Aktualisieren einfach ersetzen und auf „Publish“ klicken – der Link oben bleibt unverändert.',
      type: 'file',
      validation: (rule) =>
        rule.required().custom(async (value, context) => {
          const ref = value?.asset?._ref
          if (!ref) return true
          const client = context.getClient({ apiVersion: '2026-12-01' })
          const size = await client.fetch<number | null>('*[_id == $id][0].size', { id: ref })
          if (typeof size === 'number' && size > MEMBER_DOCUMENT_MAX_BYTES) {
            return 'Die Datei ist größer als 5 MB und kann nicht über den direkten Download-Link ausgeliefert werden.'
          }
          return true
        }),
    }),
    defineField({
      name: 'note',
      title: 'Interne Notiz',
      description: 'Nur für Administratoren im Studio sichtbar.',
      type: 'text',
      rows: 2,
    }),
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current' },
    prepare: ({ title, slug }: { title?: string; slug?: string }) => ({
      title,
      subtitle: slug ? `/dokumente/${slug}` : 'Kein Link vergeben',
    }),
  },
})
