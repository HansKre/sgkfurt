import { CogIcon } from '@sanity/icons/Cog'
import {
  type ConditionalPropertyCallback,
  defineArrayMember,
  defineField,
  defineType,
} from 'sanity'
import { linkAnnotation } from '../objects/richText'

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
    { name: 'club', title: 'Verein' },
    { name: 'events', title: 'Termine' },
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
      description: 'Erscheint im Bereich „Verein → Anfrage & Mitgliedsantrag“.',
      type: 'array',
      of: [defineArrayMember({ type: 'feeRow' })],
      group: 'membership',
    }),
    defineField({
      name: 'feesNote',
      title: 'Hinweis zu Beiträgen',
      description:
        'Optionaler Hinweis unter der Beitragstabelle in „Verein → Anfrage & Mitgliedsantrag“.',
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
      name: 'heroImage',
      title: 'Startseiten-Foto',
      type: 'imageWithAlt',
      group: 'home',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seasonStatusEnabled',
      title: 'Seestatus anzeigen',
      description:
        'Hinweisleiste unter dem Startseiten-Foto. Bleiben Überschrift und Text leer, wechselt sie automatisch nach Datum: vom 1. März bis 31. Oktober „Saison läuft. Segeln erlaubt bis 31. Oktober …“, vom 1. November bis Ende Februar „Winterruhe. Der See ist aus Naturschutzgründen gesperrt – Saisonstart am 1. März …“ (Jahr jeweils automatisch).',
      type: 'boolean',
      initialValue: true,
      group: 'home',
    }),
    defineField({
      name: 'seasonStatusTitle',
      title: 'Seestatus: eigene Überschrift',
      description:
        'Optional, z. B. „Eisfläche gesperrt.“ Wird fett vor dem Text angezeigt. Leer lassen = automatischer Wechsel Saison/Winterruhe nach Datum.',
      type: 'string',
      group: 'home',
      hidden: isSeasonStatusOff,
    }),
    defineField({
      name: 'seasonStatusText',
      title: 'Seestatus: eigener Text',
      description:
        'Optional. Sobald Überschrift oder Text ausgefüllt ist, wird nur dieser Inhalt angezeigt und der automatische Wechsel nach Datum ist abgeschaltet. Zum Zurückkehren zur Automatik beide Felder leeren.',
      type: 'text',
      rows: 2,
      group: 'home',
      hidden: isSeasonStatusOff,
    }),
    defineField({
      name: 'recurringEvents',
      title: 'Regelmäßige Termine',
      description:
        'Box „Regelmäßige Termine“ auf der Termine-Seite. Jeder Absatz wird ein Listenpunkt. Links auf eigene Seiten als Pfad, z. B. /jugend. Leer = Box wird nicht angezeigt.',
      type: 'array',
      group: 'events',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [
              { title: 'Fett', value: 'strong' },
              { title: 'Unterstrichen', value: 'underline' },
            ],
            annotations: [linkAnnotation],
          },
        }),
      ],
    }),
    defineField({
      name: 'siteMap',
      title: 'Lageplan',
      description: 'Erscheint auf der Seite „Verein & Revier“. Am besten als SVG hochladen.',
      type: 'image',
      group: 'club',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternativtext',
          description: 'Kurze Beschreibung des Plans (für Screenreader).',
          type: 'string',
          validation: (rule) => rule.required().max(160),
        }),
        defineField({ name: 'caption', title: 'Bildunterschrift', type: 'string' }),
      ],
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
      name: 'description',
      title: 'Kurzbeschreibung des Vereins',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'externalLinks',
      title: 'Nützliche Links (Wetter, Pegel …)',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
      group: 'club',
    }),
    defineField({
      name: 'mapLinks',
      title: 'Anfahrt (Google-Maps-Links)',
      description: 'Erscheinen unter dem Lageplan auf der Seite „Verein & Revier“.',
      type: 'array',
      of: [defineArrayMember({ type: 'socialLink' })],
      group: 'club',
    }),
  ],
  preview: { prepare: () => ({ title: 'Einstellungen' }) },
})
