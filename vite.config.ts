import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom gives the tests a fake browser page to render into.
    environment: 'jsdom',
    // globals lets you write describe / it / expect without importing them,
    // which is how Jest works too.
    globals: true,
    setupFiles: './src/setupTests.ts',
  },
})
