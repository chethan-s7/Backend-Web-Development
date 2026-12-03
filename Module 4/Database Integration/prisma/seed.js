require('dotenv').config();
const prisma = require('../src/db/prisma');
const posts = require('../src/data/postSeed');

async function main() {
  const author = await prisma.user.upsert({
    where: { id: 1 },
    update: { name: 'Community Member' },
    create: { id: 1, name: 'Community Member' },
  });

  for (const post of posts) {
    await prisma.post.upsert({
      where: { id: post.id },
      update: { title: post.title, body: post.body, authorId: author.id },
      create: { ...post, authorId: author.id },
    });
  }

  // Explicit seed IDs must not leave PostgreSQL serial generators behind them.
  await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"User"', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM "User"), 1))`;
  await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"Post"', 'id'), GREATEST((SELECT COALESCE(MAX(id), 1) FROM "Post"), 1))`;
}

main()
  .catch((error) => {
    console.error('Database seed failed. Check DATABASE_URL and migration status.');
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
