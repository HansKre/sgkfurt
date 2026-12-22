import { DownloadIcon } from '@sanity/icons/Download'
import { defineField, defineType } from 'sanity'

export const download = defineType({
  name: 'download',
  title: 'Download',
  type: 'document',
  icon: DownloadIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Beschreibung', type: 'text', rows: 2 }),
    defineField({
      name: 'file',
      title: 'Datei',
      type: 'file',
      options: { accept: '.pdf' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Bereich',
      type: 'string',
      options: {
        list: [
          { title: 'Anleitungen', value: 'anleitung' },
          { title: 'Jugend', value: 'jugend' },
          { title: 'Verein', value: 'verein' },
        ],
      },
      initialValue: 'anleitung',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'category' } },
})
