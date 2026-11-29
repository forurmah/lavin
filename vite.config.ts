/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The API (server/) runs on port 4000. In development Vite forwards /api and /uploads there,
// so the frontend can always call relative paths like fetch('/api/products').
const api = 'http://127.0.0.1:4000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': api,
      '/uploads': api,
    },
  },
  preview: {
    proxy: {
      '/api': api,
      '/uploads': api,
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // only the frontend; server/ has its own Vitest config and needs MySQL
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
