import { DocumentIcon } from '@sanity/icons/Document'
import { defineField, defineType } from 'sanity'

export const PAGE_IDS = [
  { title: 'Verein', value: 'verein' },
  { title: 'Jugend', value: 'jugend' },
  { title: 'Ferienprogramm', value: 'ferienprogramm' },
  { title: 'Spenden', value: 'spenden' },
  { title: 'Impressum', value: 'impressum' },
  { title: 'Datenschutz', value: 'datenschutz' },
] as const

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
    defineField({
      name: 'key',
      title: 'Seite',
      description: 'Bestimmt, wo der Inhalt auf der Website erscheint.',
      type: 'string',
      options: { list: [...PAGE_IDS] },
      readOnly: true,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', title: 'Einleitung', type: 'text', rows: 3 }),
    defineField({ name: 'heroImage', title: 'Titelbild', type: 'imageWithAlt' }),
    defineField({ name: 'body', title: 'Inhalt', type: 'richText' }),
    defineField({ name: 'seo', title: 'Suchmaschinen & Vorschau', type: 'seo' }),
  ],
  preview: { select: { title: 'title', subtitle: 'key' } },
})
