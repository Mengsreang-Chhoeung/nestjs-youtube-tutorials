import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.spec.ts'],
    // Set here so the tests do not depend on anyone's .env file.
    env: { API_KEY: 'test-key-0123456789', DEBUG: 'false', PORT: '3000' },
  },
});
