// Seed script for mongosh - run with: mongosh mongodb://localhost:27017/shoplee prisma/seed.mongosh.js
// This bypasses Prisma's replica set requirement by using native MongoDB operations
// All reference fields (parentID, categoryID, brandID, specGroupID) are stored as ObjectId

const dbName = "shoplee";
const database = db.getSiblingDB(dbName);

print("🌱 Starting seed...");

// ─── BRANDS ───
const brands = database.Brand.insertMany([
  { name: "Apple" },
  { name: "Samsung" },
  { name: "Sony" },
  { name: "ASUS" },
  { name: "Canon" },
  { name: "Google" },
  { name: "Wacom" },
]);
const bIds = brands.insertedIds;
const apple = bIds[0];
const samsung = bIds[1];
const sony = bIds[2];
const asus = bIds[3];
const canon = bIds[4];
const google = bIds[5];
const wacom = bIds[6];
print("  ✅ Brands created.");

// ─── SPEC GROUPS ───
const specGroups = database.SpecGroup.insertMany([
  { title: "General", specs: ["Brand", "Model", "Year"] },
  { title: "Display", specs: ["Size", "Resolution", "Type"] },
  { title: "Performance", specs: ["Processor", "RAM", "Storage"] },
  { title: "Camera", specs: ["Resolution", "Sensor Size", "Lens Mount"] },
  { title: "Connectivity", specs: ["Wi-Fi", "Bluetooth", "Ports"] },
  { title: "Audio", specs: ["Type", "Driver Size", "Noise Cancelling"] },
]);
const sgIds = specGroups.insertedIds;
const sgGeneral = sgIds[0];
const sgDisplay = sgIds[1];
const sgPerformance = sgIds[2];
const sgCamera = sgIds[3];
const sgConnectivity = sgIds[4];
const sgAudio = sgIds[5];
print("  ✅ Spec Groups created.");

// ─── TOP-LEVEL CATEGORIES (groups — parentID = null) ───
const topCats = database.Category.insertMany([
  { name: "PC & Laptops", url: "pc-laptops", iconUrl: "computerIcon", iconSize: [20, 18], parentID: null },
  { name: "Smartphones", url: "smartphones", iconUrl: "phoneIcon", iconSize: [14, 22], parentID: null },
  { name: "TVs", url: "tvs", iconUrl: "tvIcon", iconSize: [20, 16], parentID: null },
  { name: "Video Games", url: "video-games", iconUrl: "gameIcon", iconSize: [22, 20], parentID: null },
  { name: "Photography", url: "photography", iconUrl: "cameraIcon", iconSize: [20, 18], parentID: null },
  { name: "Tablets", url: "tablets", iconUrl: "tabletIcon", iconSize: [14, 22], parentID: null },
  { name: "Watches", url: "watches", iconUrl: "watchIcon", iconSize: [18, 20], parentID: null },
  { name: "Audio", url: "audio", iconUrl: "musicIcon", iconSize: [18, 20], parentID: null },
  { name: "Accessories", url: "accessories", iconUrl: "mouseIcon", iconSize: [18, 20], parentID: null },
  { name: "Health", url: "health", iconUrl: "healthIcon", iconSize: [20, 20], parentID: null },
]);
const tcIds = topCats.insertedIds;
const catPcLaptops = tcIds[0];
const catSmartphones = tcIds[1];
const catTvs = tcIds[2];
const catVideoGames = tcIds[3];
const catPhotography = tcIds[4];
const catTablets = tcIds[5];
const catWatches = tcIds[6];
const catAudio = tcIds[7];
const catAccessories = tcIds[8];
const catHealth = tcIds[9];
print("  ✅ Top-level categories created.");

// ─── SUB-CATEGORIES (level 2) ───
// parentID is stored as ObjectId (matching Prisma's @db.ObjectId)
const subCats = database.Category.insertMany([
  { name: "Computer", url: "computer", parentID: catPcLaptops, iconUrl: null, iconSize: [] },
  { name: "Laptops", url: "laptops", parentID: catPcLaptops, iconUrl: null, iconSize: [] },
  { name: "Apple iPhone", url: "apple-iphone", parentID: catSmartphones, iconUrl: null, iconSize: [] },
  { name: "Samsung Galaxy", url: "samsung-galaxy", parentID: catSmartphones, iconUrl: null, iconSize: [] },
  { name: "Google Pixel", url: "google-pixel", parentID: catSmartphones, iconUrl: null, iconSize: [] },
  { name: "Cameras", url: "cameras", parentID: catPhotography, iconUrl: null, iconSize: [] },
  { name: "Apple", url: "apple", parentID: catTablets, iconUrl: null, iconSize: [] },
  { name: "Samsung", url: "samsung", parentID: catTablets, iconUrl: null, iconSize: [] },
  { name: "Apple", url: "apple", parentID: catWatches, iconUrl: null, iconSize: [] },
  { name: "Samsung", url: "Samsung", parentID: catWatches, iconUrl: null, iconSize: [] },
  { name: "Headphones", url: "headphones", parentID: catAudio, iconUrl: null, iconSize: [] },
  { name: "Consoles", url: "consoles", parentID: catVideoGames, iconUrl: null, iconSize: [] },
  { name: "Controllers", url: "controllers", parentID: catVideoGames, iconUrl: null, iconSize: [] },
]);
const scIds = subCats.insertedIds;
const catComputer = scIds[0];
const catLaptops = scIds[1];
const catAppleIphone = scIds[2];
const catSamsungGalaxy = scIds[3];
const catGooglePixel = scIds[4];
const catCameras = scIds[5];
const catAppleTablets = scIds[6];
const catSamsungTablets = scIds[7];
const catAppleWatch = scIds[8];
const catSamsungWatch = scIds[9];
const catHeadphones = scIds[10];
const catConsoles = scIds[11];
const catControllers = scIds[12];
print("  ✅ Sub-categories created.");

// ─── SUB-SUB CATEGORIES (level 3) ───
const subSubCats = database.Category.insertMany([
  { name: "iMac", url: "imac", parentID: catComputer, iconUrl: null, iconSize: [] },
  { name: "ASUS", url: "asus", parentID: catLaptops, iconUrl: null, iconSize: [] },
  { name: "Apple", url: "apple", parentID: catHeadphones, iconUrl: null, iconSize: [] },
]);
const sscIds = subSubCats.insertedIds;
const catImac = sscIds[0];
const catAsusLaptops = sscIds[1];
const catAppleHeadphones = sscIds[2];
print("  ✅ Sub-sub-categories created.");

// ─── Category-SpecGroup Links ───
const catSpecLinks = [];
[catComputer, catLaptops, catImac, catAsusLaptops].forEach(catId => {
  [sgGeneral, sgDisplay, sgPerformance].forEach(sgId => {
    catSpecLinks.push({ categoryID: catId, specGroupID: sgId });
  });
});
database.Category_SpecGroup.insertMany(catSpecLinks);
print("  ✅ Category-SpecGroup links created.");

// ─── PRODUCTS ───
// All reference fields (categoryID, brandID) are ObjectIds
// specGroupID inside specs array are strings (Prisma embedded type uses String, not ObjectId)

database.Product.insertMany([
  // 1. Apple iMac (ID: 65e22d7f580cd983d5aa5a2f)
  {
    _id: ObjectId("65e22d7f580cd983d5aa5a2f"),
    name: "Apple iMac 24-inch M3",
    desc: "The new iMac with M3 chip delivers blazing-fast performance and stunning design.",
    isAvailable: true,
    specialFeatures: ["8GB Memory", "256GB SSD", "M3 chip", "24-inch Retina Display"],
    images: ["/images/products/imac2_1.jpg", "/images/products/imac2_2.jpg", "/images/products/imac2_3.jpg", "/images/products/imac2_4.jpg"],
    categoryID: catImac,
    price: 1299.0,
    salePrice: 1119.0,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "iMac 24-inch", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["24 inches", "4480 x 2520", "Retina 4.5K"] },
      { specGroupID: sgPerformance.toString(), specValues: ["Apple M3", "8 GB", "256 GB SSD"] },
    ],
  },
  // 2. ASUS ROG Laptop (ID: 65e6008bcb99bb936d4cb7ac)
  {
    _id: ObjectId("65e6008bcb99bb936d4cb7ac"),
    name: "ASUS ROG Strix G17 Gaming Laptop",
    desc: "Dominate games with the ROG Strix G17 featuring powerful processor, 32GB RAM, and stunning OLED display.",
    isAvailable: true,
    specialFeatures: ["32GB RAM", "17-inch OLED Display", "1TB SSD"],
    images: ["/images/products/asusRog1.jpg", "/images/products/asusRog2.jpg", "/images/products/asusRog3.jpg", "/images/products/asusRog4.jpg", "/images/products/asusRog5.jpg"],
    categoryID: catAsusLaptops,
    price: 2499.99,
    salePrice: 2149.99,
    brandID: asus,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["ASUS", "ROG Strix G17", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["17.3 inches", "2560 x 1440", "OLED"] },
      { specGroupID: sgPerformance.toString(), specValues: ["AMD Ryzen 9 7945HX", "32 GB", "1 TB SSD"] },
    ],
  },
  // 3. ASUS Zenbook
  {
    name: "ASUS ZenBook 14 OLED",
    desc: "Ultra-thin and light, featuring an OLED display for stunning visuals and all-day battery life.",
    isAvailable: true,
    specialFeatures: ["16GB RAM", "14-inch OLED", "Intel Core Ultra"],
    images: ["/images/products/asusZen1.jpg", "/images/products/asusZen2.jpg", "/images/products/asusZen3.jpg", "/images/products/asusZen4.jpg", "/images/products/asusZen5.jpg"],
    categoryID: catAsusLaptops,
    price: 1299.99,
    salePrice: null,
    brandID: asus,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["ASUS", "ZenBook 14 OLED", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["14 inches", "2880 x 1800", "OLED"] },
      { specGroupID: sgPerformance.toString(), specValues: ["Intel Core Ultra 7", "16 GB", "512 GB SSD"] },
    ],
  },
  // 4. iPad Pro (ID: 65e6244fcb99bb936d4cb7c0)
  {
    _id: ObjectId("65e6244fcb99bb936d4cb7c0"),
    name: "Apple 12.9-inch iPad Pro",
    desc: "The ultimate iPad experience with M2 chip, stunning display, and pro cameras.",
    isAvailable: true,
    specialFeatures: ["Wi-Fi", "256GB", "12.9-inch Liquid Retina XDR"],
    images: ["/images/products/ipadPro1.jpg", "/images/products/ipadPro2.jpg", "/images/products/ipadPro3.jpg", "/images/products/ipadPro4.jpg", "/images/products/ipadPro5.jpg"],
    categoryID: catAppleTablets,
    price: 1149.0,
    salePrice: 1099.0,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "iPad Pro 12.9", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["12.9 inches", "2732 x 2048", "Liquid Retina XDR"] },
      { specGroupID: sgPerformance.toString(), specValues: ["Apple M2", "8 GB", "256 GB"] },
    ],
  },
  // 5. iPad Air
  {
    name: "Apple iPad Air",
    desc: "Power meets portability. iPad Air with M1 chip delivers incredible performance.",
    isAvailable: true,
    specialFeatures: ["Wi-Fi", "64GB", "10.9-inch"],
    images: ["/images/products/ipadAir1.jpg", "/images/products/ipadAir2.jpg", "/images/products/ipadAir3.jpg"],
    categoryID: catAppleTablets,
    price: 599.0,
    salePrice: null,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "iPad Air", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["10.9 inches", "2360 x 1640", "Liquid Retina"] },
      { specGroupID: sgPerformance.toString(), specValues: ["Apple M1", "8 GB", "64 GB"] },
    ],
  },
  // 6. iPhone 15 Pro Max (ID: 65e6530ecb99bb936d4cb7db)
  {
    _id: ObjectId("65e6530ecb99bb936d4cb7db"),
    name: "Apple iPhone 15 Pro Max",
    desc: "The most powerful iPhone ever. Featuring titanium design, A17 Pro chip, and revolutionary camera system.",
    isAvailable: true,
    specialFeatures: ["256GB", "Blue Titanium", "A17 Pro chip"],
    images: ["/images/products/iphone1.jpg", "/images/products/iphone2.jpg", "/images/products/iphone3.jpg"],
    categoryID: catAppleIphone,
    price: 1199.99,
    salePrice: 1059.99,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "iPhone 15 Pro Max", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["6.7 inches", "2796 x 1290", "Super Retina XDR OLED"] },
      { specGroupID: sgPerformance.toString(), specValues: ["A17 Pro", "8 GB", "256 GB"] },
    ],
  },
  // 7. Samsung Galaxy S23 Ultra
  {
    name: "Samsung Galaxy S23 Ultra",
    desc: "Redefines the smartphone experience with the built-in S Pen, 200MP camera, and powerful processor.",
    isAvailable: true,
    specialFeatures: ["256GB", "Phantom Black", "200MP Camera"],
    images: ["/images/products/samsungS23_1.jpg", "/images/products/samsungS23_2.jpg", "/images/products/samsungS23_3.jpg", "/images/products/samsungS23_4.jpg"],
    categoryID: catSamsungGalaxy,
    price: 1199.99,
    salePrice: 999.99,
    brandID: samsung,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Samsung", "Galaxy S23 Ultra", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["6.8 inches", "3088 x 1440", "Dynamic AMOLED 2X"] },
      { specGroupID: sgPerformance.toString(), specValues: ["Snapdragon 8 Gen 2", "12 GB", "256 GB"] },
    ],
  },
  // 8. Sony Alpha 7RV (ID: 65e656decb99bb936d4cb7e4)
  {
    _id: ObjectId("65e656decb99bb936d4cb7e4"),
    name: "Sony Alpha 7RV Full Frame Camera",
    desc: "Breathtaking resolution with 61MP sensor, advanced autofocus, and 8K video capability.",
    isAvailable: true,
    specialFeatures: ["Full Frame", "Body Only", "40MP"],
    images: ["/images/products/sonyAlpha7_1.jpg", "/images/products/sonyAlpha7_2.jpg", "/images/products/sonyAlpha7_3.jpg", "/images/products/sonyAlpha7_4.jpg"],
    categoryID: catCameras,
    price: 4499.0,
    salePrice: 3699.0,
    brandID: sony,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Sony", "Alpha 7R V", "2024"] },
      { specGroupID: sgCamera.toString(), specValues: ["61 MP", "Full Frame 35mm", "Sony E-mount"] },
    ],
  },
  // 9. Canon EOS R5
  {
    name: "Canon EOS R5 Mirrorless Camera",
    desc: "Pushes the boundaries with 45MP full-frame sensor and 8K video recording.",
    isAvailable: true,
    specialFeatures: ["Full Frame", "45MP", "8K Video"],
    images: ["/images/products/canon1.jpg", "/images/products/canon2.jpg"],
    categoryID: catCameras,
    price: 3899.0,
    salePrice: null,
    brandID: canon,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Canon", "EOS R5", "2024"] },
      { specGroupID: sgCamera.toString(), specValues: ["45 MP", "Full Frame 35mm", "Canon RF"] },
    ],
  },
  // 10. Apple Airpods Pro (ID: 65e6eed69d4ab819d1158193)
  {
    _id: ObjectId("65e6eed69d4ab819d1158193"),
    name: "Apple AirPods Pro (3rd Generation)",
    desc: "AirPods Pro with adaptive audio, USB-C charging, and 2x more Active Noise Cancellation.",
    isAvailable: true,
    specialFeatures: ["Built-In Microphone", "3rd Generation", "Water Resistant"],
    images: ["/images/products/airpods1.jpg", "/images/products/airpods2.jpg", "/images/products/airpods3.jpg", "/images/products/airpods4.jpg"],
    categoryID: catAppleHeadphones,
    price: 129.99,
    salePrice: null,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "AirPods Pro 3rd Gen", "2024"] },
      { specGroupID: sgAudio.toString(), specValues: ["In-Ear", "Custom Apple Driver", "Yes - Active"] },
      { specGroupID: sgConnectivity.toString(), specValues: ["N/A", "Bluetooth 5.3", "USB-C"] },
    ],
  },
  // 11. Apple Airpods MAX (ID: 65e6ef559d4ab819d1158194)
  {
    _id: ObjectId("65e6ef559d4ab819d1158194"),
    name: "Apple AirPods Max",
    desc: "High-fidelity audio with the magical ease of AirPods. Custom acoustic design and Active Noise Cancellation.",
    isAvailable: true,
    specialFeatures: ["Wireless", "Noise Cancelling", "Built-In Microphone"],
    images: ["/images/products/airpodsMax1.jpg", "/images/products/airpodsMax2.jpg", "/images/products/airpodsMax3.jpg", "/images/products/airpodsMax4.jpg"],
    categoryID: catAppleHeadphones,
    price: 579.0,
    salePrice: 519.0,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "AirPods Max", "2024"] },
      { specGroupID: sgAudio.toString(), specValues: ["Over-Ear", "40mm Apple Driver", "Yes - Active"] },
      { specGroupID: sgConnectivity.toString(), specValues: ["N/A", "Bluetooth 5.0", "Lightning"] },
    ],
  },
  // 12. Apple Magic Mouse (ID: 65e6f3fd9d4ab819d1158197)
  {
    _id: ObjectId("65e6f3fd9d4ab819d1158197"),
    name: "Apple Magic Mouse",
    desc: "Multi-Touch surface for intuitive gesture support. Wireless and rechargeable.",
    isAvailable: true,
    specialFeatures: ["Bluetooth", "White", "Rechargeable"],
    images: ["/images/products/appleMouse1.jpg", "/images/products/appleMouse2.jpg", "/images/products/appleMouse3.jpg", "/images/products/appleMouse4.jpg"],
    categoryID: catComputer,
    price: 79.99,
    salePrice: 55.49,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "Magic Mouse", "2024"] },
      { specGroupID: sgConnectivity.toString(), specValues: ["N/A", "Bluetooth", "Lightning"] },
    ],
  },
  // 13. Apple Watch Ultra 2 (ID: 65e6f5339d4ab819d115819c)
  {
    _id: ObjectId("65e6f5339d4ab819d115819c"),
    name: "Apple Watch Ultra 2",
    desc: "The most rugged and capable Apple Watch. 49mm titanium case, precision GPS, 36 hours battery.",
    isAvailable: true,
    specialFeatures: ["GPS + Cellular", "Titanium", "49mm"],
    images: ["/images/products/appleWatch1.jpg", "/images/products/appleWatch2.jpg", "/images/products/appleWatch3.jpg", "/images/products/appleWatch4.jpg", "/images/products/appleWatch5.jpg"],
    categoryID: catAppleWatch,
    price: 799.0,
    salePrice: null,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "Watch Ultra 2", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["49mm", "502 x 410", "OLED LTPO"] },
      { specGroupID: sgConnectivity.toString(), specValues: ["Wi-Fi 4", "Bluetooth 5.3", "N/A"] },
    ],
  },
  // 14. PS5 Controller (ID: 65e6f5f89d4ab819d115819f)
  {
    _id: ObjectId("65e6f5f89d4ab819d115819f"),
    name: "Sony PS5 DualSense Controller",
    desc: "Haptic feedback, adaptive triggers, and built-in microphone with the PS5 DualSense wireless controller.",
    isAvailable: true,
    specialFeatures: ["Bluetooth", "Version 2", "Haptic Feedback"],
    images: ["/images/products/ps5Controller1.jpg", "/images/products/ps5Controller2.jpg", "/images/products/ps5Controller3.jpg", "/images/products/ps5Controller4.jpg"],
    categoryID: catControllers,
    price: 69.0,
    salePrice: null,
    brandID: sony,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Sony", "DualSense V2", "2024"] },
      { specGroupID: sgConnectivity.toString(), specValues: ["N/A", "Bluetooth 5.1", "USB-C"] },
    ],
  },
  // 15. Wacom Cintiq Pro (ID: 65e6f7469d4ab819d11581a1)
  {
    _id: ObjectId("65e6f7469d4ab819d11581a1"),
    name: "Wacom Cintiq Pro 27",
    desc: "The ultimate creative pen display for professional artists, designers, and creative enthusiasts.",
    isAvailable: true,
    specialFeatures: ["27-inch 4K Display", "Pro Pen 3", "120Hz"],
    images: ["/images/products/imac1.jpg", "/images/products/imac2.jpg", "/images/products/imac3.jpg", "/images/products/imac4.jpg"],
    categoryID: catComputer,
    price: 3499.0,
    salePrice: null,
    brandID: wacom,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Wacom", "Cintiq Pro 27", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["27 inches", "3840 x 2160", "IPS"] },
    ],
  },
  // 16. PlayStation 5 (ID: 65e6f80a9d4ab819d11581a2)
  {
    _id: ObjectId("65e6f80a9d4ab819d11581a2"),
    name: "Sony PlayStation 5",
    desc: "Lightning-fast loading, deeper immersion with haptic feedback, and stunning gaming experiences.",
    isAvailable: true,
    specialFeatures: ["825GB SSD", "4K Gaming", "Ray Tracing"],
    images: ["/images/products/PS5.jpg", "/images/products/PS5_2.jpg", "/images/products/PS5_3.jpg"],
    categoryID: catConsoles,
    price: 499.0,
    salePrice: null,
    brandID: sony,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Sony", "PlayStation 5", "2024"] },
      { specGroupID: sgPerformance.toString(), specValues: ["AMD Zen 2 Custom", "16 GB GDDR6", "825 GB SSD"] },
    ],
  },
  // 17. iMac Pro
  {
    name: "Apple iMac 24-inch M3 Pro",
    desc: "Pro-level iMac with M3 Pro for demanding creative workflows.",
    isAvailable: true,
    specialFeatures: ["16GB Memory", "512GB SSD", "M3 Pro chip"],
    images: ["/images/products/imac1.jpg", "/images/products/imac2.jpg", "/images/products/imac3.jpg", "/images/products/imac4.jpg"],
    categoryID: catImac,
    price: 1999.0,
    salePrice: 1849.0,
    brandID: apple,
    optionSets: [],
    specs: [
      { specGroupID: sgGeneral.toString(), specValues: ["Apple", "iMac 24-inch M3 Pro", "2024"] },
      { specGroupID: sgDisplay.toString(), specValues: ["24 inches", "4480 x 2520", "Retina 4.5K"] },
      { specGroupID: sgPerformance.toString(), specValues: ["Apple M3 Pro", "16 GB", "512 GB SSD"] },
    ],
  },
]);

print("  ✅ Products created.");

// ─── Summary ───
const productCount = database.Product.countDocuments();
const categoryCount = database.Category.countDocuments();
const brandCount = database.Brand.countDocuments();
print("");
print("🎉 Seed complete!");
print("   " + categoryCount + " categories, " + brandCount + " brands, " + productCount + " products");
