import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Deployed only to Vercel, served at the domain root, so Vite's default base ('/') is correct.
export default defineConfig({
  plugins: [react()],
  // Vendored Veritx design system (hub ADR 006): never edited here, see vx-design/CHANGELOG.md.
  resolve: { alias: { '@design': fileURLToPath(new URL('./vx-design/src', import.meta.url)) } },
})
