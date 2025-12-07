const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const categories = [];
  for (const name of ['Electronics','Books','Clothing','Home','Toys']) {
    const c = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name }
    });
    categories.push(c);
  }

  for (let i = 1; i <= 20; i++) {
    await prisma.product.create({
      data: {
        name: `Product ${i}`,
        description: `Description for product ${i}`,
        price: Math.round((10 + Math.random()*490) * 100)/100,
        categoryId: categories[(i-1) % categories.length].id,
        image: null
      }
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
