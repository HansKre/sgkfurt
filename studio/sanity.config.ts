import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { SINGLETON_TYPES, schemaTypes } from './schemaTypes'
import { structure } from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? ''
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production'

const FIXED_TYPES = new Set([...SINGLETON_TYPES, 'page'])
const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'default',
  title: 'SGK Kirchentellinsfurt',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !FIXED_TYPES.has(schemaType)),
      {
        id: 'page-by-key',
        title: 'Seite',
        schemaType: 'page',
        parameters: [
          { name: 'key', type: 'string' },
          { name: 'title', type: 'string' },
        ],
        value: (params: { key: string; title: string }) => ({
          key: params.key,
          title: params.title,
        }),
      },
      {
        id: 'download-by-category',
        title: 'Download',
        schemaType: 'download',
        parameters: [{ name: 'category', type: 'string' }],
        value: (params: { category: string }) => ({
          category: params.category,
        }),
      },
    ],
  },
  document: {
    newDocumentOptions: (prev) =>
      prev.filter(
        ({ templateId }) =>
          !FIXED_TYPES.has(templateId) &&
          templateId !== 'page-by-key' &&
          templateId !== 'download-by-category',
      ),
    actions: (prev, { schemaType }) =>
      FIXED_TYPES.has(schemaType)
        ? prev.filter(({ action }) => action !== undefined && SINGLETON_ACTIONS.has(action))
        : prev,
  },
})
