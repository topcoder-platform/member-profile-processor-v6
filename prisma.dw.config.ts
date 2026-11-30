import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/dw/schema.prisma',
  datasource: { url: process.env.DATABASE_URL_DW || process.env.DATABASE_URL },
});
