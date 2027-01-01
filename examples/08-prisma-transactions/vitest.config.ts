import { defineConfig } from 'vitest/config';

process.loadEnvFile(); // the tests use the same local database

export default defineConfig({
  test: {
    include: ['src/**/*.spec.ts'],
  },
});
