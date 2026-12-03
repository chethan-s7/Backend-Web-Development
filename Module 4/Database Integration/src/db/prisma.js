const { PrismaClient } = require('@prisma/client');

// Keep one Prisma client, and therefore one managed connection pool, per process.
const prisma = new PrismaClient();

module.exports = prisma;
