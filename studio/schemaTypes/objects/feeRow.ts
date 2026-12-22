import { defineField, defineType } from 'sanity'

export const feeRow = defineType({
  name: 'feeRow',
  title: 'Beitragszeile',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Bezeichnung',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'annual', title: 'Jahresbeitrag (€)', type: 'number' }),
    defineField({ name: 'admission', title: 'Aufnahmegebühr (€)', type: 'number' }),
    defineField({ name: 'note', title: 'Hinweis', type: 'string' }),
  ],
  preview: {
    select: { title: 'label', annual: 'annual' },
    prepare: ({ title, annual }: { title?: string; annual?: number }) => ({
      title,
      subtitle: annual === undefined ? undefined : `${annual} € / Jahr`,
    }),
  },
})
