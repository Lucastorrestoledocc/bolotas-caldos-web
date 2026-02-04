const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

function slug(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
}

async function main() {
  await prisma.admin.upsert({
    where: { email: "admin@restaurante.com" },
    update: {},
    create: {
      email: "admin@restaurante.com",
      password: "admin123",
    },
  });

  const catPizzas = await prisma.category.upsert({
    where: { slug: "pizzas" },
    update: {},
    create: { name: "Pizzas", slug: "pizzas", order: 1 },
  });
  const catBebidas = await prisma.category.upsert({
    where: { slug: "bebidas" },
    update: {},
    create: { name: "Bebidas", slug: "bebidas", order: 2 },
  });
  const catSobremesas = await prisma.category.upsert({
    where: { slug: "sobremesas" },
    update: {},
    create: { name: "Sobremesas", slug: "sobremesas", order: 3 },
  });
  const catLanches = await prisma.category.upsert({
    where: { slug: "lanches" },
    update: {},
    create: { name: "Lanches", slug: "lanches", order: 0 },
  });

  const products = [
    { name: "Pizza Margherita", description: "Molho de tomate, mussarela e manjericão fresco", price: 45.9, cat: catPizzas.id, slug: "pizza-margherita" },
    { name: "Pizza Calabresa", description: "Calabresa fatiada, cebola e azeitonas", price: 42.9, cat: catPizzas.id, slug: "pizza-calabresa" },
    { name: "Pizza 4 Queijos", description: "Mussarela, gorgonzola, parmesão e catupiry", price: 52.9, cat: catPizzas.id, slug: "pizza-4-queijos" },
    { name: "Pizza Portuguesa", description: "Presunto, ovos, cebola, ervilha e azeitonas", price: 48.9, cat: catPizzas.id, slug: "pizza-portuguesa" },
    { name: "Pizza Frango com Catupiry", description: "Frango desfiado e catupiry cremoso", price: 49.9, cat: catPizzas.id, slug: "pizza-frango-catupiry" },
    { name: "Refrigerante Lata", description: "Coca-Cola, Guaraná ou Fanta 350ml", price: 5.9, cat: catBebidas.id, slug: "refrigerante-lata" },
    { name: "Suco Natural", description: "Laranja, limão ou maracujá 500ml", price: 12.9, cat: catBebidas.id, slug: "suco-natural" },
    { name: "Água Mineral", description: "500ml", price: 3.5, cat: catBebidas.id, slug: "agua-mineral" },
    { name: "Cerveja Heineken", description: "Long neck 330ml", price: 8.9, cat: catBebidas.id, slug: "cerveja-heineken" },
    { name: "Brownie", description: "Brownie de chocolate com nozes", price: 14.9, cat: catSobremesas.id, slug: "brownie" },
    { name: "Sorvete 2 Bolas", description: "Sabores diversos", price: 12.9, cat: catSobremesas.id, slug: "sorvete-2-bolas" },
    { name: "Mousse de Maracujá", description: "Mousse cremosa de maracujá", price: 13.9, cat: catSobremesas.id, slug: "mousse-maracuja" },
    { name: "X-Burger", description: "Hambúrguer, queijo, alface e tomate", price: 24.9, cat: catLanches.id, slug: "x-burger" },
    { name: "X-Bacon", description: "Hambúrguer, bacon, queijo e molho especial", price: 28.9, cat: catLanches.id, slug: "x-bacon" },
    { name: "X-Tudo", description: "Hambúrguer, bacon, queijo, ovo, presunto e batata palha", price: 32.9, cat: catLanches.id, slug: "x-tudo" },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price,
        categoryId: p.cat,
      },
    });
  }

  const expiresVolte = new Date();
  expiresVolte.setDate(expiresVolte.getDate() + 30);
  await prisma.coupon.upsert({
    where: { code: "VOLTE10" },
    update: {},
    create: {
      code: "VOLTE10",
      discount: 10,
      type: "percent",
      expiresAt: expiresVolte,
      maxUses: null,
    },
  });
  await prisma.coupon.upsert({
    where: { code: "GRATIS" },
    update: {},
    create: {
      code: "GRATIS",
      discount: 100,
      type: "percent",
      expiresAt: null,
      maxUses: 1,
    },
  });
  await prisma.coupon.upsert({
    where: { code: "PRIMEIRA" },
    update: {},
    create: {
      code: "PRIMEIRA",
      discount: 10,
      type: "percent",
      expiresAt: null,
      maxUses: null,
    },
  });

  console.log("Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
