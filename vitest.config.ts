import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Unit tests only; e2e/ is run by Playwright.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./app', import.meta.url)) } },
  test: { include: ['app/**/*.test.ts'] },
})
