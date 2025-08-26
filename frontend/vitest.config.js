// frontend/vitest.config.js
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, 
    environment: 'jsdom',
    setupFiles: './Tests/setupTests.js',
    include: ['Tests/**/*.test.{js,jsx}'],
    coverage: {
      reporter: ['text', 'html'],
      reportsDirectory: 'coverage',
      lines: 80,
      statements: 80,
      functions: 80,
      branches: 70
    }
  }
})
