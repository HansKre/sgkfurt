import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  deployment: {
    appId: 'iwxzzgnnlbc0n3pupu6jbliu',
    autoUpdates: true,
  },
  typegen: {
    path: '../apps/web/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../apps/web/src/sanity/sanity.types.ts',
  },
})
