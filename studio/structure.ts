import { CogIcon } from '@sanity/icons/Cog'
import { DocumentIcon } from '@sanity/icons/Document'
import { UsersIcon } from '@sanity/icons/Users'
import type { StructureResolver } from 'sanity/structure'
import { PAGE_IDS } from './schemaTypes/documents/page'

export const SINGLETON_IDS = {
  siteSettings: 'siteSettings',
} as const

export const pageDocumentId = (key: string) => `page-${key}`

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Inhalte')
    .items([
      S.documentTypeListItem('news').title('Neuigkeiten'),
      S.documentTypeListItem('event').title('Termine'),
      S.documentTypeListItem('regatta').title('Regatten'),
      S.documentTypeListItem('gallery').title('Galerien'),
      S.divider(),
      S.listItem()
        .title('Verein')
        .icon(UsersIcon)
        .child(
          S.list()
            .title('Verein')
            .items([
              S.documentTypeListItem('boardMember').title('Vorstand'),
              S.documentTypeListItem('boat').title('Vereinsboote'),
              S.documentTypeListItem('download').title('Downloads'),
              S.listItem()
                .title('Seiten')
                .icon(DocumentIcon)
                .child(
                  S.list()
                    .title('Seiten')
                    .items(
                      PAGE_IDS.map(({ title, value }) =>
                        S.listItem()
                          .title(title)
                          .icon(DocumentIcon)
                          .child(
                            S.document()
                              .schemaType('page')
                              .documentId(pageDocumentId(value))
                              .title(title)
                              .initialValueTemplate('page-by-key', { key: value, title }),
                          ),
                      ),
                    ),
                ),
            ]),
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
