import { defineField, defineType } from 'sanity'

export const regattaResult = defineType({
  name: 'regattaResult',
  title: 'Platzierung',
  type: 'object',
  fields: [
    defineField({
      name: 'place',
      title: 'Platz',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1),
    }),
    defineField({
      name: 'crew',
      title: 'Crew',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'boatClass', title: 'Bootsklasse', type: 'string' }),
    defineField({ name: 'boatName', title: 'Bootsname / Segelnummer', type: 'string' }),
  ],
  preview: {
    select: { place: 'place', crew: 'crew', boatClass: 'boatClass' },
    prepare: ({
      place,
      crew,
      boatClass,
    }: {
      place?: number
      crew?: string
      boatClass?: string
    }) => ({
      title: `${place ?? '?'}. ${crew ?? ''}`,
      subtitle: boatClass,
    }),
  },
})
