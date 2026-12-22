import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { decodeBytes } from './html.ts'
import type { LegacySource } from './types.ts'

export const LEGACY_BASE_URL = 'https://www.sgkfurt.de'

/** Liest eine gespiegelte Kopie (Galerien als `g/Bilder_X.html`) oder lädt live. */
export function createSource(localDir: string | null): LegacySource {
  if (localDir) {
    return {
      baseUrl: LEGACY_BASE_URL,
      page: async (path) => {
        const gallery = /^(Bilder_[\w.]+?)\/index\.html$/.exec(path)?.[1]
        const file = gallery ? join(localDir, 'g', `${gallery}.html`) : join(localDir, path)
        return decodeBytes(await readFile(file))
      },
    }
  }
  return {
    baseUrl: LEGACY_BASE_URL,
    page: async (path) => {
      const response = await fetch(`${LEGACY_BASE_URL}/${path}`, {
        headers: { 'User-Agent': 'sgk-migration' },
      })
      if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`)
      return decodeBytes(new Uint8Array(await response.arrayBuffer()))
    },
  }
}
