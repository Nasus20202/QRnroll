import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'node',
    include: ['**/*.integration.test.ts'],
    // Integration test files share one Valkey instance and the same `codes` key
    fileParallelism: false,
  },
})
