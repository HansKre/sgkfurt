import { CalendarIcon } from '@sanity/icons/Calendar'
import { defineField, defineType } from 'sanity'

export const EVENT_CATEGORIES = [
  { title: 'Regatta', value: 'regatta' },
  { title: 'Arbeitseinsatz', value: 'arbeitseinsatz' },
  { title: 'Training', value: 'training' },
  { title: 'Versammlung', value: 'versammlung' },
  { title: 'Sonstiges', value: 'sonstiges' },
] as const

export const RECURRENCE_FREQUENCIES = [{ title: 'Wöchentlich', value: 'weekly' }] as const

export const event = defineType({
  name: 'event',
  title: 'Termin',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'start',
      title: 'Beginn',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'end',
      title: 'Ende',
      type: 'datetime',
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = (context.document as { start?: string } | undefined)?.start
          if (!end || !start) return true
          return new Date(end) >= new Date(start) ? true : 'Ende muss nach dem Beginn liegen.'
        }),
    }),
    defineField({
      name: 'allDay',
      title: 'Ganztägig',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'recurrence',
      title: 'Wiederholung',
      description:
        'Optional: Termin wiederholt sich wöchentlich am Wochentag von „Beginn“ zur selben Uhrzeit. Erscheint auf der Website an jedem Termin und im Kalender-Abo als Serie.',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({
          name: 'frequency',
          title: 'Rhythmus',
          type: 'string',
          options: { list: [...RECURRENCE_FREQUENCIES], layout: 'radio' },
          initialValue: 'weekly',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'until',
          title: 'Letzter Termin am',
          type: 'date',
          validation: (rule) =>
            rule.required().custom((until, context) => {
              const start = (context.document as { start?: string } | undefined)?.start
              if (!until || !start) return true
              return until >= start.slice(0, 10) ? true : 'Muss nach dem Beginn liegen.'
            }),
        }),
        defineField({
          name: 'exceptions',
          title: 'Fällt aus am',
          description:
            'Einzelne Tage der Serie, an denen der Termin nicht stattfindet (z. B. Ferien).',
          type: 'array',
          of: [{ type: 'date' }],
        }),
      ],
    }),
    defineField({
      name: 'location',
      title: 'Ort',
      type: 'string',
      initialValue: 'SGK-Gelände, Baggersee Kirchentellinsfurt',
    }),
    defineField({
      name: 'category',
      title: 'Kategorie',
      type: 'string',
      options: { list: [...EVENT_CATEGORIES], layout: 'radio' },
      initialValue: 'sonstiges',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'note',
      title: 'Notiz',
      type: 'text',
      rows: 3,
    }),
  ],
  orderings: [
    { title: 'Datum aufsteigend', name: 'startAsc', by: [{ field: 'start', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', start: 'start', category: 'category', until: 'recurrence.until' },
    prepare: ({
      title,
      start,
      category,
      until,
    }: {
      title?: string
      start?: string
      category?: string
      until?: string
    }) => ({
      title,
      subtitle: [
        start ? new Date(start).toLocaleDateString('de-DE') : null,
        until ? `wöchentlich bis ${new Date(until).toLocaleDateString('de-DE')}` : null,
        category,
      ]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
