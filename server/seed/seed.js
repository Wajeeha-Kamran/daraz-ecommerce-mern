require("dotenv").config();
const connectDB = require("../config/db");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const Category = require("../models/Category");
const Ad = require("../models/Ad");
const Product = require("../models/Product");

const categories = [
  { name: "Groceries & Pets", slug: "groceries-pets" },
  { name: "Health & Beauty", slug: "health-beauty" },
  { name: "Men's Fashion", slug: "mens-fashion" },
  { name: "Women's Fashion", slug: "womens-fashion" },
  { name: "Mother & Baby", slug: "mother-baby" },
  { name: "Home & Lifestyle", slug: "home-lifestyle" },
  { name: "Electronic Devices", slug: "electronic-devices" },
  { name: "Electronic Accessories", slug: "electronic-accessories" },
  { name: "TV & Home Appliances", slug: "tv-home-appliances" },
  { name: "Sports & Outdoor", slug: "sports-outdoor" }
];

const ads = [
  { title: "Grand Sale", imageKey: "grand_sale_ad.avif", relatedCategorySlugs: ["electronic-devices", "home-lifestyle", "mens-fashion"] },
  { title: "Top Brands Sale", imageKey: "top_brands_sale_ad.avif", relatedCategorySlugs: ["health-beauty", "womens-fashion", "electronic-accessories"] },
  { title: "Women Fashion", imageKey: "women_fasion_ad.avif", relatedCategorySlugs: ["womens-fashion", "mens-fashion"] },
  { title: "Electronics", imageKey: "electronics_ad.avif", relatedCategorySlugs: ["electronic-devices", "tv-home-appliances"] },
  { title: "Furniture", imageKey: "furniture_ad.avif", relatedCategorySlugs: ["home-lifestyle"] },
  { title: "Bed Sale", imageKey: "bed_sale_ad.avif", relatedCategorySlugs: ["home-lifestyle"] },
  { title: "Giveaways", imageKey: "giveaways_ad.avif", relatedCategorySlugs: ["groceries-pets", "sports-outdoor"] },
  { title: "Massage", imageKey: "massage_add.avif", relatedCategorySlugs: ["health-beauty"] },
  { title: "Olpers", imageKey: "olpers_ad.avif", relatedCategorySlugs: ["groceries-pets"] },
  { title: "Payless", imageKey: "payless_ad.avif", relatedCategorySlugs: ["mens-fashion", "womens-fashion"] }
];

function img(seedText) {
  return `https://dummyimage.com/600x600/eeeeee/111111&text=${encodeURIComponent(seedText)}`;
}

function makeProducts() {
  const list = [];
  const samples = [
    ["AirPods Pro 2nd Gen", 45999, 4.6, "electronic-accessories"],
    ["Android Smart Watch", 6999, 4.3, "electronic-accessories"],
    ["LED Smart TV 43-inch", 79999, 4.5, "tv-home-appliances"],
    ["Microwave Oven 25L", 28999, 4.2, "tv-home-appliances"],
    ["Non-Stick Cooking Set", 8999, 4.4, "home-lifestyle"],
    ["Sofa Cover Set", 3499, 4.1, "home-lifestyle"],
    ["Men's Casual Sneakers", 5499, 4.3, "mens-fashion"],
    ["Men's Denim Jacket", 6999, 4.2, "mens-fashion"],
    ["Women's Handbag", 4999, 4.5, "womens-fashion"],
    ["Women's Lawn Suit", 5999, 4.4, "womens-fashion"],
    ["Baby Diapers Pack", 3299, 4.5, "mother-baby"],
    ["Baby Feeding Bottle", 799, 4.2, "mother-baby"],
    ["Face Wash - 150ml", 899, 4.1, "health-beauty"],
    ["Vitamin C Serum", 1599, 4.4, "health-beauty"],
    ["Cat Food 2KG", 2199, 4.3, "groceries-pets"],
    ["Basmati Rice 5KG", 2899, 4.6, "groceries-pets"],
    ["Cricket Bat (Kashmir Willow)", 3499, 4.2, "sports-outdoor"],
    ["Gym Dumbbells Set", 5499, 4.4, "sports-outdoor"],
    ["Gaming Smartphone 8/256", 82999, 4.6, "electronic-devices"],
    ["Laptop Core i5 12th Gen", 189999, 4.5, "electronic-devices"]
  ];

  // duplicate variations to make the store look full
  for (let i = 0; i < 4; i++) {
    for (const [t, p, r, c] of samples) {
      list.push({
        title: `${t} ${i === 0 ? "" : `(${i + 1})`}`.trim(),
        pricePKR: p + i * 200,
        rating: Math.min(5, Math.max(1, r - (i * 0.05))),
        categorySlug: c,
        imageUrl: img(t),
        description: `Daraz-style mock product: ${t}. Original & sealed pack. Fast delivery.`,
        stock: 50 + i * 10
      });
    }
  }
  return list;
}

async function run() {
  await connectDB(process.env.MONGO_URI);

  console.log("Clearing old data...");
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Ad.deleteMany({}),
    Product.deleteMany({})
  ]);

  console.log("Seeding categories...");
  await Category.insertMany(categories);

  console.log("Seeding ads...");
  await Ad.insertMany(ads);

  console.log("Seeding products...");
  await Product.insertMany(makeProducts());

  console.log("Creating admin...");
  const passwordHash = await bcrypt.hash("Admin123!", 10);
  await User.create({
    name: "Admin",
    email: "admin@daraz.pk",
    passwordHash,
    role: "admin"
  });

  console.log("Seed complete!");
  process.exit(0);
}

run().catch((e) => {
  console.error("Seed error:", e.message);
  process.exit(1);
});
