import type { ReactNode } from 'react'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { defineField, defineType } from 'sanity'

export const news = defineType({
  name: 'news',
  title: 'Neuigkeit',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Datum',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Titelbild',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'excerpt',
      title: 'Kurztext',
      description: 'Ein bis zwei Sätze für Übersicht, Google und WhatsApp-Vorschau.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'richText',
    }),
  ],
  orderings: [
    {
      title: 'Neueste zuerst',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', date: 'publishedAt', media: 'coverImage' },
    prepare: ({ title, date, media }: { title?: string; date?: string; media?: ReactNode }) => ({
      title,
      subtitle: date ? new Date(date).toLocaleDateString('de-DE') : undefined,
      media,
    }),
  },
})
