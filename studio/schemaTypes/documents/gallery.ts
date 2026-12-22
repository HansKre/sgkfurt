import type { ReactNode } from 'react'
import { ImagesIcon } from '@sanity/icons/Images'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const gallery = defineType({
  name: 'gallery',
  title: 'Galerie',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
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
    defineField({
      name: 'coverImage',
      title: 'Titelbild',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'images',
      title: 'Bilder',
      description: 'Mehrere Fotos auf einmal hierher ziehen oder auswählen.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alternativtext', type: 'string' }],
        }),
      ],
      options: { layout: 'grid' },
    }),
  ],
  orderings: [
    { title: 'Neueste zuerst', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', date: 'date', media: 'coverImage', firstImage: 'images.0' },
    prepare: ({
      title,
      date,
      media,
      firstImage,
    }: {
      title?: string
      date?: string
      media?: ReactNode
      firstImage?: ReactNode
    }) => ({
      title,
      subtitle: date ? new Date(date).getFullYear().toString() : undefined,
      media: media ?? firstImage,
    }),
  },
})
