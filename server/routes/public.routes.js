const express = require("express");
const Category = require("../models/Category");
const Ad = require("../models/Ad");
const Product = require("../models/Product");

const router = express.Router();

router.get("/categories", async (req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  res.json(categories);
});

// Changed from /ads to /banners to avoid ad blocker blocking
router.get("/banners", async (req, res) => {
  const ads = await Ad.find().sort({ createdAt: -1 });
  res.json(ads);
});

router.get("/banners/:id", async (req, res) => {
  const ad = await Ad.findById(req.params.id);
  if (!ad) return res.status(404).json({ message: "Banner not found" });
  res.json(ad);
});

router.get("/products", async (req, res) => {
  const { category, q } = req.query;

  const filter = {};
  if (category) filter.categorySlug = category;
  if (q) filter.title = { $regex: q, $options: "i" };

  const products = await Product.find(filter).sort({ createdAt: -1 }).limit(200);
  res.json(products);
});

router.get("/products/random", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit || "12", 10), 30);
  const items = await Product.aggregate([{ $sample: { size: limit } }]);
  res.json(items);
});

router.get("/products/:id", async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json(p);
});

module.exports = router;
