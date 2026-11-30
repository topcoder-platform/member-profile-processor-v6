const { PrismaPg } = require('@prisma/adapter-pg');

function createPostgresAdapter(connectionString, defaultSchema) {
  if (!connectionString) throw new Error('A PostgreSQL connection URL is required');
  const schema = new URL(connectionString).searchParams.get('schema') || defaultSchema;
  return new PrismaPg({ connectionString }, { schema });
}

module.exports = { createPostgresAdapter };
