import { BlockContentIcon } from '@sanity/icons/BlockContent'
import { defineField, defineType } from 'sanity'

export const pageSection = defineType({
  name: 'pageSection',
  title: 'Abschnitt',
  type: 'object',
  icon: BlockContentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Überschrift',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'anchor',
      title: 'Sprungmarke',
      description: 'Direktlink auf diesen Abschnitt: …/seite#sprungmarke. Bestehende nicht ändern.',
      type: 'slug',
      options: { source: (_doc, { parent }) => (parent as { title?: string }).title ?? '' },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', title: 'Einleitung', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Bild', type: 'imageWithAlt' }),
    defineField({ name: 'body', title: 'Inhalt', type: 'richText' }),
  ],
  preview: {
    select: { title: 'title', anchor: 'anchor.current' },
    prepare: ({ title, anchor }: { title?: string; anchor?: string }) => ({
      title,
      subtitle: anchor ? `#${anchor}` : undefined,
    }),
  },
})
