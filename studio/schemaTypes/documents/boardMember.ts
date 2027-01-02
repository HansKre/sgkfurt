import { UserIcon } from '@sanity/icons/User'
import { defineField, defineType } from 'sanity'

export const boardMember = defineType({
  name: 'boardMember',
  title: 'Vorstandsmitglied',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'role',
      title: 'Amt',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'email', title: 'E-Mail', type: 'email' }),
    defineField({ name: 'phone', title: 'Mobiltelefon', type: 'string' }),
    defineField({ name: 'photo', title: 'Foto', type: 'imageWithAlt' }),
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
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
})
