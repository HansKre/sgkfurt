import { DownloadIcon } from '@sanity/icons/Download'
import { defineArrayMember, defineType } from 'sanity'

export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Überschrift', value: 'h2' },
        { title: 'Zwischenüberschrift', value: 'h3' },
        { title: 'Zitat', value: 'blockquote' },
      ],
      lists: [
        { title: 'Aufzählung', value: 'bullet' },
        { title: 'Nummeriert', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Fett', value: 'strong' },
          { title: 'Kursiv', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              {
                name: 'href',
                title: 'Adresse',
                type: 'url',
                validation: (rule) =>
                  rule
                    .required()
                    .uri({ scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true }),
              },
            ],
          },
          {
            name: 'downloadLink',
            title: 'Download',
            type: 'object',
            icon: DownloadIcon,
            description: 'Verlinkt immer die aktuelle Datei des gewählten Downloads.',
            fields: [
              {
                name: 'download',
                title: 'Download',
                type: 'reference',
                to: [{ type: 'download' }],
                validation: (rule) => rule.required(),
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({ type: 'imageWithAlt' }),
  ],
})
