import netlify from '@netlify/vite-plugin-tanstack-start'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    // Keine Edge Functions im Projekt; lokale Deno-Emulation bricht mit Deno ≥ 2.9 ab
    netlify({ dev: { edgeFunctions: { enabled: false } } }),
  ],
})
