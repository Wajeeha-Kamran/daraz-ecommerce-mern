const express = require("express");
const { auth } = require("../middleware/auth");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

router.post("/place", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  const products = await Product.find({ _id: { $in: cart.items.map((i) => i.productId) } });
  const map = new Map(products.map((p) => [String(p._id), p]));

  const items = cart.items.map((i) => {
    const p = map.get(String(i.productId));
    return {
      productId: i.productId,
      title: p?.title || "Unknown",
      pricePKR: p?.pricePKR || 0,
      qty: i.qty
    };
  });

  const totalPKR = items.reduce((sum, i) => sum + i.pricePKR * i.qty, 0);

  const order = await Order.create({ userId: req.user.id, items, totalPKR, status: "placed" });

  cart.items = [];
  await cart.save();

  res.json(order);
});

module.exports = router;
