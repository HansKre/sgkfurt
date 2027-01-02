import type { ReactNode } from 'react'
import { BlockElementIcon } from '@sanity/icons/BlockElement'
import { defineField, defineType } from 'sanity'
import { createFixedAspectCropInput } from '../../components/FixedAspectCropInput'
import { isYouTubeUrl } from '../../lib/validation'

const BoatPhotoInput = createFixedAspectCropInput({ aspectRatio: 4 / 3, label: '4:3' })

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
    defineField(
      {
        name: 'photo',
        title: 'Foto',
        type: 'imageWithAlt',
        description:
          'Wird auf der Bootskarte im 4:3-Format angezeigt – Ausschnitt unten direkt verschieben und zoomen.',
        options: { hotspot: false },
        components: { input: BoatPhotoInput },
      },
      { aliasFor: 'image' },
    ),
    defineField({
      name: 'videoUrl',
      title: 'Erklärvideo (YouTube-Link)',
      type: 'url',
      description: 'Optionaler Link zu einem YouTube-Erklärvideo für dieses Boot.',
      validation: (rule) =>
        rule.uri({ scheme: ['https'] }).custom((url, { document }) => {
          const hasThumbnail = Boolean(
            (document?.videoThumbnail as { asset?: unknown } | undefined)?.asset,
          )
          if (!url) {
            return hasThumbnail
              ? 'Du hast ein Vorschaubild hochgeladen – bitte auch den YouTube-Link eintragen oder das Bild entfernen.'
              : true
          }
          return isYouTubeUrl(url)
            ? true
            : 'Bitte eine gültige YouTube-Video-URL eingeben (z. B. https://www.youtube.com/watch?v=... oder https://youtu.be/...).'
        }),
    }),
    defineField({
      name: 'videoThumbnail',
      title: 'Vorschaubild für Erklärvideo',
      type: 'image',
      options: { hotspot: true },
      description:
        'Pflichtfeld, sobald ein Erklärvideo-Link eingetragen ist. Aus Datenschutzgründen (DSGVO) werden Vorschaubilder nicht direkt von YouTube geladen – bitte mache auf YouTube einen Screenshot vom Video und lade ihn hier hoch.',
      hidden: ({ document }) =>
        !document?.videoUrl &&
        !(document?.videoThumbnail as { asset?: unknown } | undefined)?.asset,
      validation: (rule) =>
        rule.custom((value: { asset?: unknown } | undefined, { document }) => {
          if (document?.videoUrl && !value?.asset) {
            return 'Bitte ein Vorschaubild (Screenshot aus YouTube) hochladen, wenn ein Erklärvideo verlinkt ist.'
          }
          return true
        }),
    }),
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
