import { RocketIcon } from '@sanity/icons/Rocket'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const regatta = defineType({
  name: 'regatta',
  title: 'Regatta',
  type: 'document',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      description: 'z. B. „Ansegeln 2026“ oder „Absegeln 2026“',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Datum',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'participants', title: 'Teilnehmer', type: 'number' }),
    defineField({ name: 'boats', title: 'Boote', type: 'number' }),
    defineField({
      name: 'results',
      title: 'Ergebnisse',
      type: 'array',
      of: [defineArrayMember({ type: 'regattaResult' })],
    }),
    defineField({ name: 'trophy', title: 'Wanderpokal', type: 'string' }),
    defineField({ name: 'youthTrophy', title: 'Jugendpokal', type: 'string' }),
    defineField({
      name: 'gallery',
      title: 'Galerie',
      type: 'reference',
      to: [{ type: 'gallery' }],
    }),
    defineField({ name: 'report', title: 'Bericht', type: 'richText' }),
  ],
  orderings: [
    { title: 'Neueste zuerst', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', date: 'date' },
    prepare: ({ title, date }: { title?: string; date?: string }) => ({
      title,
      subtitle: date ? new Date(date).toLocaleDateString('de-DE') : undefined,
    }),
  },
})
