import { DownloadIcon } from '@sanity/icons/Download'
import { defineField, defineType } from 'sanity'

const CATEGORY_LABELS: Record<string, string> = {
  vereinsboote: 'Vereinsboote',
  jugend: 'Jugend',
}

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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Bereich',
      type: 'string',
      options: {
        list: [
          { title: 'Vereinsboote', value: 'vereinsboote' },
          { title: 'Jugend', value: 'jugend' },
        ],
      },
      initialValue: 'vereinsboote',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', category: 'category' },
    prepare: ({ title, category }: { title?: string; category?: string }) => ({
      title,
      subtitle: category ? (CATEGORY_LABELS[category] ?? category) : undefined,
    }),
  },
})
