const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const brandsData = [
  { id: "65e52a65d321588c83a73c33", name: "Apple" },
  { id: "65e52a80d321588c83a73c35", name: "Samsung" },
  { id: "65e52e50d321588c83a73c3e", name: "Sony" },
];

const categoriesData = [
  { id: "65e0766be1b4fecb009855fb", name: "Laptops & Computers", url: "laptops-computers", parentID: null },
  { id: "65e0768be1b4fecb009855fc", name: "Phones & Tablets", url: "phones-tablets", parentID: null },
  { id: "65e0769de1b4fecb009855fd", name: "Audio", url: "audio", parentID: null },
  { id: "65e236b2580cd983d5aa5a36", name: "Laptops", url: "laptops", parentID: "65e0766be1b4fecb009855fb" },
  { id: "65e236d8580cd983d5aa5a37", name: "Desktops", url: "desktops", parentID: "65e0766be1b4fecb009855fb" },
  { id: "65e23730580cd983d5aa5a38", name: "Headphones", url: "headphones", parentID: "65e0769de1b4fecb009855fd" },
  { id: "65e23743580cd983d5aa5a39", name: "Speakers", url: "speakers", parentID: "65e0769de1b4fecb009855fd" },
];

const productsData = [
  {
    id: "65e22d7f580cd983d5aa5a2f",
    name: "Apple iMac",
    desc: "Apple iMac 24-inch with M3 chip.",
    isAvailable: true,
    price: 1299.0,
    salePrice: 1119.0,
    categoryID: "65e236d8580cd983d5aa5a37",
    brandID: "65e52a65d321588c83a73c33",
    images: ["/images/products/imac2_1.jpg", "/images/products/imac2_2.jpg"],
  },
  {
    id: "65e6ef559d4ab819d1158194",
    name: "Apple Airpods MAX",
    desc: "Wireless noise cancelling headphones.",
    isAvailable: true,
    price: 579.0,
    salePrice: 519.0,
    categoryID: "65e23730580cd983d5aa5a38",
    brandID: "65e52a65d321588c83a73c33",
    images: ["/images/products/airpodsMax1.jpg", "/images/products/airpodsMax2.jpg"],
  },
  {
    id: "65e6eed69d4ab819d1158193",
    name: "Apple Airpods Pro",
    desc: "Wireless earbuds.",
    isAvailable: true,
    price: 129.99,
    salePrice: null,
    categoryID: "65e23730580cd983d5aa5a38",
    brandID: "65e52a65d321588c83a73c33",
    images: ["/images/products/airpods1.jpg", "/images/products/airpods2.jpg"],
  },
];

async function main() {
  console.log(`Start seeding ...`);

  // Clear existing data
  // await prisma.product.deleteMany({});
  // await prisma.category.deleteMany({});
  // await prisma.brand.deleteMany({});

  // Seed Brands
  /*
  for (const b of brandsData) {
    const brand = await prisma.brand.create({
      data: b,
    });
    console.log(`Created brand with id: ${brand.id}`);
  }

  // Seed Categories
  for (const c of categoriesData) {
    const category = await prisma.category.create({
      data: c,
    });
    console.log(`Created category with id: ${category.id}`);
  }

  // Seed Products
  for (const p of productsData) {
    const product = await prisma.product.create({
      data: p,
    });
    console.log(`Created product with id: ${product.id}`);
  }
  */

  // Seed User
  try {
    const adminUser = await prisma.user.create({
      data: {
        email: "admin@shoplee.com",
        hashedPassword: "password",
        name: "Admin",
      },
    });
    console.log(`Created user with id: ${adminUser.id}`);
  } catch (e) {
    console.log("User might already exist or error occurred:", e.message);
  }

  console.log(`Seeding finished.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
