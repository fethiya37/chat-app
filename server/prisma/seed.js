import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');
  await prisma.message.deleteMany();
  await prisma.user.deleteMany();

  const alice = await prisma.user.create({ data: { name: 'Alice' } });
  const bob = await prisma.user.create({ data: { name: 'Bob' } });

  await prisma.message.createMany({
    data: [
      { content: 'Hey Bob! 👋', userId: alice.id },
      { content: 'Hi Alice, how are you?', userId: bob.id },
      { content: 'I’m great! Ready for the demo 🚀', userId: alice.id }
    ]
  });

  console.log('✅ Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
