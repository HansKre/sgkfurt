import { CogIcon } from '@sanity/icons/Cog'
import {
  type ConditionalPropertyCallback,
  defineArrayMember,
  defineField,
  defineType,
} from 'sanity'

const isSeasonStatusOff: ConditionalPropertyCallback = ({ document }) =>
  document?.seasonStatusEnabled === false

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Einstellungen',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'contact', title: 'Kontakt', default: true },
    { name: 'home', title: 'Startseite' },
    { name: 'membership', title: 'Mitgliedschaft' },
    { name: 'donation', title: 'Spenden' },
    { name: 'seo', title: 'Vorschau & Links' },
  ],
  fields: [
    defineField({
      name: 'clubName',
      title: 'Vereinsname',
      type: 'string',
      initialValue: 'Segler-Gemeinschaft Kirchentellinsfurt e.V.',
      group: 'contact',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Anschrift',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Kontakt-E-Mail',
      type: 'email',
      initialValue: 'vorstand@sgkfurt.de',
      group: 'contact',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'formRecipient',
      title: 'Empfänger Mitgliedsantrag',
      description: 'An diese Adresse werden Anfragen aus dem Formular geschickt.',
      type: 'email',
      initialValue: 'vorstand@sgkfurt.de',
      group: 'contact',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'memberCount',
      title: 'Mitgliederzahl',
      description:
        'Erscheint als Kachel auf der Seite „Verein & Revier“. Leer lassen, um sie auszublenden.',
      type: 'number',
      group: 'membership',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'fees',
      title: 'Beiträge',
      type: 'array',
      of: [defineArrayMember({ type: 'feeRow' })],
      group: 'membership',
    }),
    defineField({
      name: 'feesNote',
      title: 'Hinweis zu Beiträgen',
      type: 'text',
      rows: 2,
      group: 'membership',
    }),
    defineField({
      name: 'associations',
      title: 'Mitglied in',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
      group: 'membership',
    }),
    defineField({
      name: 'seasonStatusEnabled',
      title: 'Seestatus anzeigen',
      description:
        'Blendet den Hinweis „Saison läuft“ bzw. „Winterruhe“ unter dem Startseiten-Foto ein oder aus.',
      type: 'boolean',
      initialValue: true,
      group: 'home',
    }),
    defineField({
      name: 'seasonStatusTitle',
      title: 'Seestatus: eigene Überschrift',
      description:
        'Optional, z. B. „Winterruhe.“ Leer lassen für den automatischen Text (Saison 1.3.–31.10. mit aktuellem Datum).',
      type: 'string',
      group: 'home',
      hidden: isSeasonStatusOff,
    }),
    defineField({
      name: 'seasonStatusText',
      title: 'Seestatus: eigener Text',
      description:
        'Optional. Ist Überschrift oder Text gesetzt, ersetzt das den automatischen Hinweis vollständig.',
      type: 'text',
      rows: 2,
      group: 'home',
      hidden: isSeasonStatusOff,
    }),
    defineField({
      name: 'bankAccountHolder',
      title: 'Kontoinhaber',
      type: 'string',
      group: 'donation',
    }),
    defineField({ name: 'iban', title: 'IBAN', type: 'string', group: 'donation' }),
    defineField({ name: 'bic', title: 'BIC', type: 'string', group: 'donation' }),
    defineField({ name: 'bankName', title: 'Bank', type: 'string', group: 'donation' }),
    defineField({
      name: 'heroImage',
      title: 'Startseiten-Foto',
      type: 'imageWithAlt',
      group: 'seo',
    }),
    defineField({
      name: 'description',
      title: 'Kurzbeschreibung des Vereins',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'externalLinks',
      title: 'Nützliche Links (Wetter, Pegel …)',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
      group: 'seo',
    }),
    defineField({
      name: 'mapLinks',
      title: 'Anfahrt (Google-Maps-Links)',
      description: 'Erscheinen unter dem Lageplan auf der Seite „Verein & Revier“.',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
      group: 'seo',
    }),
  ],
  preview: { prepare: () => ({ title: 'Einstellungen' }) },
})
