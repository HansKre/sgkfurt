import type { ReactNode } from 'react'
import { BlockElementIcon } from '@sanity/icons/BlockElement'
import { defineField, defineType } from 'sanity'

export const boat = defineType({
  name: 'boat',
  title: 'Vereinsboot',
  type: 'document',
  icon: BlockElementIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Bootstyp',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'nickname', title: 'Spitzname', type: 'string' }),
    defineField({
      name: 'count',
      title: 'Anzahl',
      type: 'number',
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'crew',
      title: 'Besatzung',
      type: 'string',
      description: 'Z. B. „1 Person“ oder „2 Personen“.',
    }),
    defineField({
      name: 'suitableFor',
      title: 'Geeignet für',
      type: 'string',
      options: {
        list: ['Kinder', 'Jugend', 'Einsteiger', 'Fortgeschrittene'],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'description',
      title: 'Beschreibung',
      type: 'text',
      rows: 3,
      description: 'Ein bis zwei kurze Sätze.',
      validation: (rule) => rule.max(220),
    }),
    defineField({ name: 'photo', title: 'Foto', type: 'imageWithAlt' }),
    defineField({
      name: 'order',
      title: 'Reihenfolge',
      type: 'number',
      initialValue: 10,
      validation: (rule) => rule.required().integer(),
    }),
  ],
  orderings: [
    { title: 'Reihenfolge', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', count: 'count', media: 'photo' },
    prepare: ({ title, count, media }: { title?: string; count?: number; media?: ReactNode }) => ({
      title,
      subtitle: count && count > 1 ? `${count} Stück` : undefined,
      media,
    }),
  },
})
