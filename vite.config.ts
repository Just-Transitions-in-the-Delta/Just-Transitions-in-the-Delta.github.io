import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served at the root of the custom domain.
  base: '/',
  // `@/` is src/ (also in tsconfig.app.json).
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
