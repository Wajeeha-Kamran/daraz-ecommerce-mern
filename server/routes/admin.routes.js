const express = require("express");
const { auth, adminOnly } = require("../middleware/auth");
const Category = require("../models/Category");
const Ad = require("../models/Ad");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

const router = express.Router();
router.use(auth, adminOnly);

// dashboard
router.get("/stats", async (req, res) => {
  const [users, products, categories, ads, orders] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Category.countDocuments(),
    Ad.countDocuments(),
    Order.countDocuments()
  ]);
  res.json({ users, products, categories, ads, orders });
});

// categories CRUD
router.get("/categories", async (req, res) => res.json(await Category.find().sort({ name: 1 })));
router.post("/categories", async (req, res) => res.json(await Category.create(req.body)));
router.put("/categories/:id", async (req, res) => res.json(await Category.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete("/categories/:id", async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// ads CRUD
router.get("/ads", async (req, res) => res.json(await Ad.find().sort({ createdAt: -1 })));
router.post("/ads", async (req, res) => res.json(await Ad.create(req.body)));
router.put("/ads/:id", async (req, res) => res.json(await Ad.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete("/ads/:id", async (req, res) => {
  await Ad.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// products CRUD
router.get("/products", async (req, res) => res.json(await Product.find().sort({ createdAt: -1 }).limit(500)));

router.post("/products", async (req, res) => {
  const { categorySlug } = req.body;

  // Auto-create category if it doesn't exist
  if (categorySlug) {
    const categoryExists = await Category.findOne({ slug: categorySlug });
    if (!categoryExists) {
      // Create category with capitalized name from slug
      const categoryName = categorySlug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      await Category.create({
        name: categoryName,
        slug: categorySlug,
        description: `Auto-created category for ${categoryName}`
      });
    }
  }

  const product = await Product.create(req.body);
  res.json(product);
});

router.put("/products/:id", async (req, res) => {
  const { categorySlug } = req.body;

  // Auto-create category if it doesn't exist
  if (categorySlug) {
    const categoryExists = await Category.findOne({ slug: categorySlug });
    if (!categoryExists) {
      const categoryName = categorySlug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      await Category.create({
        name: categoryName,
        slug: categorySlug,
        description: `Auto-created category for ${categoryName}`
      });
    }
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

router.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// users + orders (read-only)
router.get("/users", async (req, res) => res.json(await User.find().select("-passwordHash").sort({ createdAt: -1 }).limit(500)));
router.get("/orders", async (req, res) => res.json(await Order.find().sort({ createdAt: -1 }).limit(500)));

module.exports = router;
