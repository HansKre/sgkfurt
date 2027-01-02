import { DocumentIcon } from '@sanity/icons/Document'
import {
  type ConditionalPropertyCallback,
  defineArrayMember,
  defineField,
  defineType,
} from 'sanity'

export const PAGE_IDS = [
  { title: 'Verein', value: 'verein' },
  { title: 'Vereinsboote', value: 'vereinsboote' },
  { title: 'Jugend', value: 'jugend' },
  { title: 'Spenden', value: 'spenden' },
  { title: 'Kalender-Abo', value: 'kalender' },
  { title: 'Impressum', value: 'impressum' },
  { title: 'Datenschutz', value: 'datenschutz' },
] as const

const LEGAL_KEYS = new Set(['impressum', 'datenschutz'])

/** Impressum/Datenschutz zeigen nur Titel, Einleitung und Text. */
const isLegalPage: ConditionalPropertyCallback = ({ document }) =>
  typeof document?.key === 'string' && LEGAL_KEYS.has(document.key)

type Section = { _key: string; anchor?: { current?: string } }

const hasDuplicateAnchor = (sections: Section[] | undefined) => {
  const anchors = (sections ?? []).map((section) => section.anchor?.current).filter(Boolean)
  return new Set(anchors).size !== anchors.length
}

export const page = defineType({
  name: 'page',
  title: 'Seite',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    // Interne Kennung (vom Studio gesetzt): verbindet das Dokument mit seiner Route.
    defineField({ name: 'key', type: 'string', hidden: true, readOnly: true }),
    defineField({
      name: 'intro',
      title: 'Einleitung',
      type: 'text',
      rows: 3,
      validation: (rule) =>
        rule.custom((intro: string | undefined, { document }) =>
          intro || (typeof document?.key === 'string' && LEGAL_KEYS.has(document.key))
            ? true
            : 'Bitte eine Einleitung eingeben.',
        ),
    }),
    defineField({
      name: 'heroImage',
      title: 'Titelbild',
      description: 'Erscheint über dem Inhalt und als Vorschaubild beim Teilen.',
      type: 'imageWithAlt',
      hidden: isLegalPage,
    }),
    defineField({ name: 'body', title: 'Inhalt', type: 'richText' }),
    defineField({
      name: 'sections',
      title: 'Abschnitte',
      description:
        'Erscheinen in dieser Reihenfolge unter dem Inhalt, jeweils mit eigener Überschrift.',
      type: 'array',
      of: [defineArrayMember({ type: 'pageSection' })],
      hidden: isLegalPage,
      validation: (rule) =>
        rule.custom((sections: Section[] | undefined) =>
          hasDuplicateAnchor(sections) ? 'Jede Sprungmarke darf nur einmal vorkommen.' : true,
        ),
    }),
    defineField({
      name: 'seo',
      title: 'Suchmaschinen & Vorschau',
      type: 'seo',
      hidden: isLegalPage,
    }),
  ],
  preview: { select: { title: 'title' } },
})
