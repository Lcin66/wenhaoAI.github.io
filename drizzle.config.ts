import type { Config } from 'drizzle-kit';

export default {
  schema: './src/storage/database/shared/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/ai-creative-hub',
  },
} satisfies Config;
