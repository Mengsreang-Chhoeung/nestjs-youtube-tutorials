import { randomBytes } from 'node:crypto';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.spec.ts'],
    env: { JWT_SECRET: randomBytes(32).toString('hex') }, // a new one for each run
  },
});
