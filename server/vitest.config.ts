import { defineConfig } from 'vitest/config'

// Integration tests: they talk to the real local MySQL database `lavin` (loaded with db/products.sql),
// so MySQL must be running. They only read data.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
})
