import { defineConfig, env } from 'prisma/config';

process.loadEnvFile(); // Prisma 7 does not read .env by itself

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: env('DATABASE_URL') },
});
