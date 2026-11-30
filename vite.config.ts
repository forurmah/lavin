/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The catalog is built into the site (src/data/catalog.json) and photos live in public/uploads,
// both made by `npm run export` in server/. So neither development nor the live site needs the API running.

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // only the frontend; server/ has its own Vitest config and needs MySQL
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
