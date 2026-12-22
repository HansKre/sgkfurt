import { defineField, defineType } from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'Suchmaschinen & Vorschau',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'description',
      title: 'Beschreibung',
      description: 'Erscheint in Google und in WhatsApp-Vorschauen. 50–160 Zeichen.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'image',
      title: 'Vorschaubild',
      description: 'Optional. Wird als Vorschau beim Teilen verwendet (ideal 1200×630).',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
})
