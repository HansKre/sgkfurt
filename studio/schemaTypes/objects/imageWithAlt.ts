import { defineField, defineType } from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Bild',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternativtext',
      description: 'Kurze Beschreibung des Bildinhalts (für Screenreader und Suchmaschinen).',
      type: 'string',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'caption',
      title: 'Bildunterschrift',
      type: 'string',
      // Nur Bilder im Fließtext zeigen eine Unterschrift (Array-Eintrag statt benanntes Feld).
      hidden: ({ path }) => typeof path.at(-2) === 'string',
    }),
  ],
})
