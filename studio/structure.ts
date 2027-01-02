import { BlockElementIcon } from '@sanity/icons/BlockElement'
import { CogIcon } from '@sanity/icons/Cog'
import { DocumentIcon } from '@sanity/icons/Document'
import { DownloadIcon } from '@sanity/icons/Download'
import { SparklesIcon } from '@sanity/icons/Sparkles'
import { UsersIcon } from '@sanity/icons/Users'
import type { StructureBuilder, StructureResolver } from 'sanity/structure'
import { PAGE_IDS } from './schemaTypes/documents/page'

export const SINGLETON_IDS = {
  siteSettings: 'siteSettings',
} as const

export const pageDocumentId = (key: string) => `page-${key}`

const MAIN_PAGE_KEYS = new Set(['verein', 'vereinsboote', 'jugend'])

const pageListItem = (S: StructureBuilder, key: string, title: string) =>
  S.listItem()
    .title(title)
    .icon(DocumentIcon)
    .child(
      S.document()
        .schemaType('page')
        .documentId(pageDocumentId(key))
        .title(title)
        .initialValueTemplate('page-by-key', { key, title }),
    )

const downloadListItem = (
  S: StructureBuilder,
  category: 'vereinsboote' | 'jugend',
  listTitle: string,
) =>
  S.listItem()
    .title('Downloads')
    .icon(DownloadIcon)
    .child(
      S.documentTypeList('download')
        .title(listTitle)
        .filter('_type == "download" && category == $category')
        .params({ category })
        .initialValueTemplates([S.initialValueTemplateItem('download-by-category', { category })]),
    )

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Inhalte')
    .items([
      S.documentTypeListItem('news').title('Neuigkeiten'),
      S.documentTypeListItem('event').title('Termine'),
      S.listItem()
        .title('Verein')
        .icon(UsersIcon)
        .child(
          S.list()
            .title('Verein')
            .items([
              pageListItem(S, 'verein', 'Seite „Verein“'),
              S.documentTypeListItem('boardMember').title('Vorstand'),
            ]),
        ),
      S.listItem()
        .title('Vereinsboote')
        .icon(BlockElementIcon)
        .child(
          S.list()
            .title('Vereinsboote')
            .items([
              pageListItem(S, 'vereinsboote', 'Seite „Vereinsboote“'),
              S.documentTypeListItem('boat').title('Boote'),
              downloadListItem(S, 'vereinsboote', 'Downloads (Vereinsboote)'),
            ]),
        ),
      S.listItem()
        .title('Jugend')
        .icon(SparklesIcon)
        .child(
          S.list()
            .title('Jugend')
            .items([
              pageListItem(S, 'jugend', 'Seite „Jugend“'),
              downloadListItem(S, 'jugend', 'Downloads (Jugend)'),
            ]),
        ),
      S.documentTypeListItem('regatta').title('Regatten'),
      S.documentTypeListItem('gallery').title('Galerie'),
      S.divider(),
      S.documentTypeListItem('memberDocument').title('Mitgliedsdokumente (intern)'),
      S.listItem()
        .title('Weitere Seiten')
        .icon(DocumentIcon)
        .child(
          S.list()
            .title('Weitere Seiten')
            .items(
              PAGE_IDS.filter(({ value }) => !MAIN_PAGE_KEYS.has(value)).map(({ title, value }) =>
                pageListItem(S, value, title),
              ),
            ),
        ),
      S.divider(),
      S.listItem()
        .title('Einstellungen')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId(SINGLETON_IDS.siteSettings)
            .title('Einstellungen'),
        ),
    ])
