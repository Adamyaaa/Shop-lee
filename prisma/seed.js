const { PrismaClient } = require("@prisma/client");

const db = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data (skip if collections are empty or MongoDB lacks replica set)
  try {
    await db.pageVisit.deleteMany();
    await db.category_OptionSet.deleteMany();
    await db.category_SpecGroup.deleteMany();
    await db.product.deleteMany();
    await db.category.deleteMany();
    await db.brand.deleteMany();
    await db.specGroup.deleteMany();
    await db.optionSet.deleteMany();
    console.log("  Cleared existing data.");
  } catch (e) {
    console.log("  Skipping cleanup (collections may be empty or no replica set). Proceeding...");
  }

  // ─── BRANDS ───
  const apple = await db.brand.create({ data: { name: "Apple" } });
  const samsung = await db.brand.create({ data: { name: "Samsung" } });
  const sony = await db.brand.create({ data: { name: "Sony" } });
  const asus = await db.brand.create({ data: { name: "ASUS" } });
  const canon = await db.brand.create({ data: { name: "Canon" } });
  const google = await db.brand.create({ data: { name: "Google" } });
  const wacom = await db.brand.create({ data: { name: "Wacom" } });
  console.log("  ✅ Brands created.");

  // ─── SPEC GROUPS ───
  const sgGeneral = await db.specGroup.create({
    data: { title: "General", specs: ["Brand", "Model", "Year"] },
  });
  const sgDisplay = await db.specGroup.create({
    data: { title: "Display", specs: ["Size", "Resolution", "Type"] },
  });
  const sgPerformance = await db.specGroup.create({
    data: { title: "Performance", specs: ["Processor", "RAM", "Storage"] },
  });
  const sgCamera = await db.specGroup.create({
    data: { title: "Camera", specs: ["Resolution", "Sensor Size", "Lens Mount"] },
  });
  const sgConnectivity = await db.specGroup.create({
    data: { title: "Connectivity", specs: ["Wi-Fi", "Bluetooth", "Ports"] },
  });
  const sgAudio = await db.specGroup.create({
    data: { title: "Audio", specs: ["Type", "Driver Size", "Noise Cancelling"] },
  });
  console.log("  ✅ Spec Groups created.");

  // ─── TOP-LEVEL CATEGORIES (groups) ───
  const catPcLaptops = await db.category.create({
    data: {
      name: "PC & Laptops",
      url: "pc-laptops",
      iconUrl: "computerIcon",
      iconSize: [20, 18],
    },
  });
  const catSmartphones = await db.category.create({
    data: {
      name: "Smartphones",
      url: "smartphones",
      iconUrl: "phoneIcon",
      iconSize: [14, 22],
    },
  });
  const catTvs = await db.category.create({
    data: {
      name: "TVs",
      url: "tvs",
      iconUrl: "tvIcon",
      iconSize: [20, 16],
    },
  });
  const catVideoGames = await db.category.create({
    data: {
      name: "Video Games",
      url: "video-games",
      iconUrl: "gameIcon",
      iconSize: [22, 20],
    },
  });
  const catPhotography = await db.category.create({
    data: {
      name: "Photography",
      url: "photography",
      iconUrl: "cameraIcon",
      iconSize: [20, 18],
    },
  });
  const catTablets = await db.category.create({
    data: {
      name: "Tablets",
      url: "tablets",
      iconUrl: "tabletIcon",
      iconSize: [14, 22],
    },
  });
  const catWatches = await db.category.create({
    data: {
      name: "Watches",
      url: "watches",
      iconUrl: "watchIcon",
      iconSize: [18, 20],
    },
  });
  const catAudio = await db.category.create({
    data: {
      name: "Audio",
      url: "audio",
      iconUrl: "musicIcon",
      iconSize: [18, 20],
    },
  });
  const catAccessories = await db.category.create({
    data: {
      name: "Accessories",
      url: "accessories",
      iconUrl: "mouseIcon",
      iconSize: [18, 20],
    },
  });
  const catHealth = await db.category.create({
    data: {
      name: "Health",
      url: "health",
      iconUrl: "healthIcon",
      iconSize: [20, 20],
    },
  });
  console.log("  ✅ Top-level categories created.");

  // ─── SUB-CATEGORIES (level 2) ───
  const catComputer = await db.category.create({
    data: {
      name: "Computer",
      url: "computer",
      parentID: catPcLaptops.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catLaptops = await db.category.create({
    data: {
      name: "Laptops",
      url: "laptops",
      parentID: catPcLaptops.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catAppleIphone = await db.category.create({
    data: {
      name: "Apple iPhone",
      url: "apple-iphone",
      parentID: catSmartphones.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catSamsungGalaxy = await db.category.create({
    data: {
      name: "Samsung Galaxy",
      url: "samsung-galaxy",
      parentID: catSmartphones.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catGooglePixel = await db.category.create({
    data: {
      name: "Google Pixel",
      url: "google-pixel",
      parentID: catSmartphones.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catCameras = await db.category.create({
    data: {
      name: "Cameras",
      url: "cameras",
      parentID: catPhotography.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catAppleTablets = await db.category.create({
    data: {
      name: "Apple",
      url: "apple",
      parentID: catTablets.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catSamsungTablets = await db.category.create({
    data: {
      name: "Samsung",
      url: "samsung",
      parentID: catTablets.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catAppleWatch = await db.category.create({
    data: {
      name: "Apple",
      url: "apple",
      parentID: catWatches.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catSamsungWatch = await db.category.create({
    data: {
      name: "Samsung",
      url: "Samsung",
      parentID: catWatches.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catHeadphones = await db.category.create({
    data: {
      name: "Headphones",
      url: "headphones",
      parentID: catAudio.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catConsoles = await db.category.create({
    data: {
      name: "Consoles",
      url: "consoles",
      parentID: catVideoGames.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catControllers = await db.category.create({
    data: {
      name: "Controllers",
      url: "controllers",
      parentID: catVideoGames.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  console.log("  ✅ Sub-categories created.");

  // ─── SUB-SUB CATEGORIES (level 3) ───
  const catImac = await db.category.create({
    data: {
      name: "iMac",
      url: "imac",
      parentID: catComputer.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catAsusLaptops = await db.category.create({
    data: {
      name: "ASUS",
      url: "asus",
      parentID: catLaptops.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  const catAppleHeadphones = await db.category.create({
    data: {
      name: "Apple",
      url: "apple",
      parentID: catHeadphones.id,
      iconUrl: null,
      iconSize: [],
    },
  });
  console.log("  ✅ Sub-sub-categories created.");

  // ─── Link Spec Groups to Categories ───
  for (const catId of [catComputer.id, catLaptops.id, catImac.id, catAsusLaptops.id]) {
    await db.category_SpecGroup.create({
      data: { categoryID: catId, specGroupID: sgGeneral.id },
    });
    await db.category_SpecGroup.create({
      data: { categoryID: catId, specGroupID: sgDisplay.id },
    });
    await db.category_SpecGroup.create({
      data: { categoryID: catId, specGroupID: sgPerformance.id },
    });
  }
  console.log("  ✅ Category-SpecGroup links created.");

  // ─── PRODUCTS ───
  // Using hardcoded IDs that match the ones in productLists.ts and homepageData.ts
  // We'll create products with the specific IDs the app expects

  // Helper to create a product with a specific ID
  async function createProduct(data) {
    return db.product.create({ data });
  }

  // 1. Apple iMac (ID: 65e22d7f580cd983d5aa5a2f)
  const imac = await createProduct({
    id: "65e22d7f580cd983d5aa5a2f",
    name: "Apple iMac 24-inch M3",
    desc: "The new iMac with M3 chip delivers blazing-fast performance and stunning design. With a gorgeous 24-inch 4.5K Retina display, this all-in-one desktop redefines what a desktop computer can do.",
    isAvailable: true,
    specialFeatures: ["8GB Memory", "256GB SSD", "M3 chip", "24-inch Retina Display"],
    images: ["/images/products/imac2_1.jpg", "/images/products/imac2_2.jpg", "/images/products/imac2_3.jpg", "/images/products/imac2_4.jpg"],
    categoryID: catImac.id,
    price: 1299.0,
    salePrice: 1119.0,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "iMac 24-inch", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["24 inches", "4480 x 2520", "Retina 4.5K"] },
      { specGroupID: sgPerformance.id, specValues: ["Apple M3", "8 GB", "256 GB SSD"] },
    ],
  });

  // 2. ASUS ROG Laptop (ID: 65e6008bcb99bb936d4cb7ac)
  const asusRog = await createProduct({
    id: "65e6008bcb99bb936d4cb7ac",
    name: "ASUS ROG Strix G17 Gaming Laptop",
    desc: "Dominate games with the ROG Strix G17 featuring a powerful processor, 32GB RAM, and stunning OLED display for immersive gaming experiences.",
    isAvailable: true,
    specialFeatures: ["32GB RAM", "17-inch OLED Display", "1TB SSD"],
    images: ["/images/products/asusRog1.jpg", "/images/products/asusRog2.jpg", "/images/products/asusRog3.jpg", "/images/products/asusRog4.jpg", "/images/products/asusRog5.jpg"],
    categoryID: catAsusLaptops.id,
    price: 2499.99,
    salePrice: 2149.99,
    brandID: asus.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["ASUS", "ROG Strix G17", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["17.3 inches", "2560 x 1440", "OLED"] },
      { specGroupID: sgPerformance.id, specValues: ["AMD Ryzen 9 7945HX", "32 GB", "1 TB SSD"] },
    ],
  });

  // 3. ASUS Zenbook (no hardcoded ID, just additional content)
  const asusZen = await createProduct({
    name: "ASUS ZenBook 14 OLED",
    desc: "Ultra-thin and light, the ZenBook 14 features an OLED display for stunning visuals and all-day battery life.",
    isAvailable: true,
    specialFeatures: ["16GB RAM", "14-inch OLED", "Intel Core Ultra"],
    images: ["/images/products/asusZen1.jpg", "/images/products/asusZen2.jpg", "/images/products/asusZen3.jpg", "/images/products/asusZen4.jpg", "/images/products/asusZen5.jpg"],
    categoryID: catAsusLaptops.id,
    price: 1299.99,
    salePrice: null,
    brandID: asus.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["ASUS", "ZenBook 14 OLED", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["14 inches", "2880 x 1800", "OLED"] },
      { specGroupID: sgPerformance.id, specValues: ["Intel Core Ultra 7", "16 GB", "512 GB SSD"] },
    ],
  });

  // 4. iPad Pro (ID: 65e6244fcb99bb936d4cb7c0)
  const ipadPro = await createProduct({
    id: "65e6244fcb99bb936d4cb7c0",
    name: "Apple 12.9-inch iPad Pro",
    desc: "The ultimate iPad experience. With the M2 chip, stunning display, and pro cameras, iPad Pro delivers extraordinary performance for the most demanding tasks.",
    isAvailable: true,
    specialFeatures: ["Wi-Fi", "256GB", "12.9-inch Liquid Retina XDR"],
    images: ["/images/products/ipadPro1.jpg", "/images/products/ipadPro2.jpg", "/images/products/ipadPro3.jpg", "/images/products/ipadPro4.jpg", "/images/products/ipadPro5.jpg"],
    categoryID: catAppleTablets.id,
    price: 1149.0,
    salePrice: 1099.0,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "iPad Pro 12.9", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["12.9 inches", "2732 x 2048", "Liquid Retina XDR"] },
      { specGroupID: sgPerformance.id, specValues: ["Apple M2", "8 GB", "256 GB"] },
    ],
  });

  // 5. iPad Air (extra content)
  const ipadAir = await createProduct({
    name: "Apple iPad Air",
    desc: "Power meets portability. iPad Air with M1 chip delivers incredible performance in a thin and light design.",
    isAvailable: true,
    specialFeatures: ["Wi-Fi", "64GB", "10.9-inch"],
    images: ["/images/products/ipadAir1.jpg", "/images/products/ipadAir2.jpg", "/images/products/ipadAir3.jpg"],
    categoryID: catAppleTablets.id,
    price: 599.0,
    salePrice: null,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "iPad Air", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["10.9 inches", "2360 x 1640", "Liquid Retina"] },
      { specGroupID: sgPerformance.id, specValues: ["Apple M1", "8 GB", "64 GB"] },
    ],
  });

  // 6. iPhone 15 Pro Max (ID: 65e6530ecb99bb936d4cb7db)
  const iphone = await createProduct({
    id: "65e6530ecb99bb936d4cb7db",
    name: "Apple iPhone 15 Pro Max",
    desc: "The most powerful iPhone ever. Featuring titanium design, A17 Pro chip, and a revolutionary camera system.",
    isAvailable: true,
    specialFeatures: ["256GB", "Blue Titanium", "A17 Pro chip"],
    images: ["/images/products/iphone1.jpg", "/images/products/iphone2.jpg", "/images/products/iphone3.jpg"],
    categoryID: catAppleIphone.id,
    price: 1199.99,
    salePrice: 1059.99,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "iPhone 15 Pro Max", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["6.7 inches", "2796 x 1290", "Super Retina XDR OLED"] },
      { specGroupID: sgPerformance.id, specValues: ["A17 Pro", "8 GB", "256 GB"] },
    ],
  });

  // 7. Samsung Galaxy S23 Ultra
  const samsungS23 = await createProduct({
    name: "Samsung Galaxy S23 Ultra",
    desc: "The Galaxy S23 Ultra redefines the smartphone experience with the built-in S Pen, 200MP camera, and powerful Snapdragon processor.",
    isAvailable: true,
    specialFeatures: ["256GB", "Phantom Black", "200MP Camera"],
    images: ["/images/products/samsungS23_1.jpg", "/images/products/samsungS23_2.jpg", "/images/products/samsungS23_3.jpg", "/images/products/samsungS23_4.jpg"],
    categoryID: catSamsungGalaxy.id,
    price: 1199.99,
    salePrice: 999.99,
    brandID: samsung.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Samsung", "Galaxy S23 Ultra", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["6.8 inches", "3088 x 1440", "Dynamic AMOLED 2X"] },
      { specGroupID: sgPerformance.id, specValues: ["Snapdragon 8 Gen 2", "12 GB", "256 GB"] },
    ],
  });

  // 8. Sony Alpha 7RV (ID: 65e656decb99bb936d4cb7e4)
  const sonyAlpha = await createProduct({
    id: "65e656decb99bb936d4cb7e4",
    name: "Sony Alpha 7RV Full Frame Camera",
    desc: "The Alpha 7R V delivers breathtaking resolution with 61MP sensor, advanced autofocus, and 8K video capability.",
    isAvailable: true,
    specialFeatures: ["Full Frame", "Body Only", "40MP"],
    images: ["/images/products/sonyAlpha7_1.jpg", "/images/products/sonyAlpha7_2.jpg", "/images/products/sonyAlpha7_3.jpg", "/images/products/sonyAlpha7_4.jpg"],
    categoryID: catCameras.id,
    price: 4499.0,
    salePrice: 3699.0,
    brandID: sony.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Sony", "Alpha 7R V", "2024"] },
      { specGroupID: sgCamera.id, specValues: ["61 MP", "Full Frame 35mm", "Sony E-mount"] },
    ],
  });

  // 9. Canon EOS R5
  const canonR5 = await createProduct({
    name: "Canon EOS R5 Mirrorless Camera",
    desc: "The Canon EOS R5 pushes the boundaries of mirrorless cameras with 45MP full-frame sensor and 8K video recording.",
    isAvailable: true,
    specialFeatures: ["Full Frame", "45MP", "8K Video"],
    images: ["/images/products/canon1.jpg", "/images/products/canon2.jpg"],
    categoryID: catCameras.id,
    price: 3899.0,
    salePrice: null,
    brandID: canon.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Canon", "EOS R5", "2024"] },
      { specGroupID: sgCamera.id, specValues: ["45 MP", "Full Frame 35mm", "Canon RF"] },
    ],
  });

  // 10. Apple Airpods Pro (ID: 65e6eed69d4ab819d1158193)
  const airpodsPro = await createProduct({
    id: "65e6eed69d4ab819d1158193",
    name: "Apple AirPods Pro (3rd Generation)",
    desc: "AirPods Pro with adaptive audio, USB-C charging, and up to 2x more Active Noise Cancellation.",
    isAvailable: true,
    specialFeatures: ["Built-In Microphone", "3rd Generation", "Water Resistant"],
    images: ["/images/products/airpods1.jpg", "/images/products/airpods2.jpg", "/images/products/airpods3.jpg", "/images/products/airpods4.jpg"],
    categoryID: catAppleHeadphones.id,
    price: 129.99,
    salePrice: null,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "AirPods Pro 3rd Gen", "2024"] },
      { specGroupID: sgAudio.id, specValues: ["In-Ear", "Custom Apple Driver", "Yes - Active"] },
      { specGroupID: sgConnectivity.id, specValues: ["N/A", "Bluetooth 5.3", "USB-C"] },
    ],
  });

  // 11. Apple Airpods MAX (ID: 65e6ef559d4ab819d1158194)
  const airpodsMax = await createProduct({
    id: "65e6ef559d4ab819d1158194",
    name: "Apple AirPods Max",
    desc: "AirPods Max combine high-fidelity audio with the magical ease of AirPods. Featuring custom acoustic design and Active Noise Cancellation.",
    isAvailable: true,
    specialFeatures: ["Wireless", "Noise Cancelling", "Built-In Microphone"],
    images: ["/images/products/airpodsMax1.jpg", "/images/products/airpodsMax2.jpg", "/images/products/airpodsMax3.jpg", "/images/products/airpodsMax4.jpg"],
    categoryID: catAppleHeadphones.id,
    price: 579.0,
    salePrice: 519.0,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "AirPods Max", "2024"] },
      { specGroupID: sgAudio.id, specValues: ["Over-Ear", "40mm Apple Driver", "Yes - Active"] },
      { specGroupID: sgConnectivity.id, specValues: ["N/A", "Bluetooth 5.0", "Lightning"] },
    ],
  });

  // 12. Apple Magic Mouse (ID: 65e6f3fd9d4ab819d1158197)
  const appleMouse = await createProduct({
    id: "65e6f3fd9d4ab819d1158197",
    name: "Apple Magic Mouse",
    desc: "The Apple Magic Mouse features a Multi-Touch surface for intuitive gesture support. Wireless and rechargeable.",
    isAvailable: true,
    specialFeatures: ["Bluetooth", "White", "Rechargeable"],
    images: ["/images/products/appleMouse1.jpg", "/images/products/appleMouse2.jpg", "/images/products/appleMouse3.jpg", "/images/products/appleMouse4.jpg"],
    categoryID: catComputer.id,
    price: 79.99,
    salePrice: 55.49,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "Magic Mouse", "2024"] },
      { specGroupID: sgConnectivity.id, specValues: ["N/A", "Bluetooth", "Lightning"] },
    ],
  });

  // 13. Apple Watch Ultra 2 (ID: 65e6f5339d4ab819d115819c)
  const appleWatch = await createProduct({
    id: "65e6f5339d4ab819d115819c",
    name: "Apple Watch Ultra 2",
    desc: "The most rugged and capable Apple Watch ever. With a 49mm titanium case, precision GPS, and up to 36 hours of battery life.",
    isAvailable: true,
    specialFeatures: ["GPS + Cellular", "Titanium", "49mm"],
    images: ["/images/products/appleWatch1.jpg", "/images/products/appleWatch2.jpg", "/images/products/appleWatch3.jpg", "/images/products/appleWatch4.jpg", "/images/products/appleWatch5.jpg"],
    categoryID: catAppleWatch.id,
    price: 799.0,
    salePrice: null,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "Watch Ultra 2", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["49mm", "502 x 410", "OLED LTPO"] },
      { specGroupID: sgConnectivity.id, specValues: ["Wi-Fi 4", "Bluetooth 5.3", "N/A"] },
    ],
  });

  // 14. PS5 Controller (ID: 65e6f5f89d4ab819d115819f)
  const ps5Controller = await createProduct({
    id: "65e6f5f89d4ab819d115819f",
    name: "Sony PS5 DualSense Controller",
    desc: "Experience haptic feedback, adaptive triggers, and a built-in microphone with the PS5 DualSense wireless controller.",
    isAvailable: true,
    specialFeatures: ["Bluetooth", "Version 2", "Haptic Feedback"],
    images: ["/images/products/ps5Controller1.jpg", "/images/products/ps5Controller2.jpg", "/images/products/ps5Controller3.jpg", "/images/products/ps5Controller4.jpg"],
    categoryID: catControllers.id,
    price: 69.0,
    salePrice: null,
    brandID: sony.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Sony", "DualSense V2", "2024"] },
      { specGroupID: sgConnectivity.id, specValues: ["N/A", "Bluetooth 5.1", "USB-C"] },
    ],
  });

  // 15. Wacom Cintiq Pro (ID: 65e6f7469d4ab819d11581a1)
  const wacomCintiq = await createProduct({
    id: "65e6f7469d4ab819d11581a1",
    name: "Wacom Cintiq Pro 27",
    desc: "The Wacom Cintiq Pro 27 is the ultimate creative pen display, designed for professional artists, designers, and creative enthusiasts.",
    isAvailable: true,
    specialFeatures: ["27-inch 4K Display", "Pro Pen 3", "120Hz"],
    images: ["/images/products/imac1.jpg", "/images/products/imac2.jpg", "/images/products/imac3.jpg", "/images/products/imac4.jpg"],
    categoryID: catComputer.id,
    price: 3499.0,
    salePrice: null,
    brandID: wacom.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Wacom", "Cintiq Pro 27", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["27 inches", "3840 x 2160", "IPS"] },
    ],
  });

  // 16. PlayStation 5 (ID: 65e6f80a9d4ab819d11581a2)
  const ps5 = await createProduct({
    id: "65e6f80a9d4ab819d11581a2",
    name: "Sony PlayStation 5",
    desc: "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with haptic feedback, and stunning gaming experiences.",
    isAvailable: true,
    specialFeatures: ["825GB SSD", "4K Gaming", "Ray Tracing"],
    images: ["/images/products/PS5.jpg", "/images/products/PS5_2.jpg", "/images/products/PS5_3.jpg"],
    categoryID: catConsoles.id,
    price: 499.0,
    salePrice: null,
    brandID: sony.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Sony", "PlayStation 5", "2024"] },
      { specGroupID: sgPerformance.id, specValues: ["AMD Zen 2 Custom", "16 GB GDDR6", "825 GB SSD"] },
    ],
  });

  // Additional products for iMac category to make the Computer page look fuller
  const imac2 = await createProduct({
    name: "Apple iMac 24-inch M3 Pro",
    desc: "The pro-level iMac with M3 Pro for demanding creative workflows. Powerful enough for professional video editing and 3D rendering.",
    isAvailable: true,
    specialFeatures: ["16GB Memory", "512GB SSD", "M3 Pro chip"],
    images: ["/images/products/imac1.jpg", "/images/products/imac2.jpg", "/images/products/imac3.jpg", "/images/products/imac4.jpg"],
    categoryID: catImac.id,
    price: 1999.0,
    salePrice: 1849.0,
    brandID: apple.id,
    specs: [
      { specGroupID: sgGeneral.id, specValues: ["Apple", "iMac 24-inch M3 Pro", "2024"] },
      { specGroupID: sgDisplay.id, specValues: ["24 inches", "4480 x 2520", "Retina 4.5K"] },
      { specGroupID: sgPerformance.id, specValues: ["Apple M3 Pro", "16 GB", "512 GB SSD"] },
    ],
  });

  console.log("  ✅ Products created.");

  // Summary
  const productCount = await db.product.count();
  const categoryCount = await db.category.count();
  const brandCount = await db.brand.count();
  console.log(`\n🎉 Seed complete!`);
  console.log(`   ${categoryCount} categories, ${brandCount} brands, ${productCount} products`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
