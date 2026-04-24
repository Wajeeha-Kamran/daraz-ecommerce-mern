const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { auth } = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate("items.productId");
  res.json(cart || { userId: req.user.id, items: [] });
});

router.post("/add", auth, async (req, res) => {
  const { productId, qty } = req.body || {};
  if (!productId) return res.status(400).json({ message: "productId required" });
  const quantity = Math.max(parseInt(qty || "1", 10), 1);

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Stock validation
    if (product.stock < quantity) {
      return res.status(400).json({ message: `Not enough stock. Only ${product.stock} items available.` });
    }

    // Use findOneAndUpdate for atomic operation to avoid version conflicts
    let cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      cart = await Cart.create({ userId: req.user.id, items: [{ productId, qty: quantity }] });
      // Decrease stock
      product.stock -= quantity;
      await product.save();
      return res.json(cart);
    }

    const idx = cart.items.findIndex((i) => String(i.productId) === String(productId));
    if (idx >= 0) {
      const currentlyInCart = cart.items[idx].qty;
      const availableStock = product.stock;

      if (quantity > availableStock) {
        return res.status(400).json({ message: `Not enough stock. Only ${availableStock} more items available.` });
      }
      cart.items[idx].qty += quantity;
    } else {
      cart.items.push({ productId, qty: quantity });
    }

    // Decrease product stock
    product.stock -= quantity;
    await product.save();

    // Save cart with retry on version error
    let saved = false;
    let retries = 3;
    while (!saved && retries > 0) {
      try {
        await cart.save();
        saved = true;
      } catch (err) {
        if (err.name === 'VersionError' && retries > 1) {
          // Refetch cart and retry
          cart = await Cart.findOne({ userId: req.user.id });
          const idx = cart.items.findIndex((i) => String(i.productId) === String(productId));
          if (idx >= 0) {
            cart.items[idx].qty += quantity;
          } else {
            cart.items.push({ productId, qty: quantity });
          }
          retries--;
        } else {
          throw err;
        }
      }
    }

    res.json(cart);
  } catch (error) {
    console.error("Error in add to cart:", error);
    res.status(500).json({ message: "Failed to add to cart" });
  }
});

router.post("/update", auth, async (req, res) => {
  const { productId, qty } = req.body || {};
  const quantity = parseInt(qty || "1", 10);

  try {
    let cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.json({ userId: req.user.id, items: [] });

    const item = cart.items.find((i) => String(i.productId) === String(productId));
    if (item) {
      const oldQty = item.qty;
      const qtyDiff = quantity - oldQty;

      if (qtyDiff !== 0) {
        const product = await Product.findById(productId);
        if (product) {
          if (qtyDiff > 0) {
            if (product.stock < qtyDiff) {
              return res.status(400).json({ message: `Not enough stock. Only ${product.stock} more items available.` });
            }
            product.stock -= qtyDiff;
          } else {
            product.stock += Math.abs(qtyDiff);
          }
          await product.save();
        }
      }
    }

    cart.items = cart.items
      .map((i) => (String(i.productId) === String(productId) ? { ...i.toObject(), qty: quantity } : i))
      .filter((i) => i.qty > 0);

    // Save with retry
    let saved = false;
    let retries = 3;
    while (!saved && retries > 0) {
      try {
        await cart.save();
        saved = true;
      } catch (err) {
        if (err.name === 'VersionError' && retries > 1) {
          cart = await Cart.findOne({ userId: req.user.id });
          cart.items = cart.items
            .map((i) => (String(i.productId) === String(productId) ? { ...i.toObject(), qty: quantity } : i))
            .filter((i) => i.qty > 0);
          retries--;
        } else {
          throw err;
        }
      }
    }

    res.json(cart);
  } catch (error) {
    console.error("Error in update cart:", error);
    res.status(500).json({ message: "Failed to update cart" });
  }
});

router.post("/remove", auth, async (req, res) => {
  const { productId } = req.body || {};

  try {
    let cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.json({ userId: req.user.id, items: [] });

    const item = cart.items.find((i) => String(i.productId) === String(productId));

    if (item) {
      const product = await Product.findById(productId);
      if (product) {
        product.stock += item.qty;
        await product.save();
      }
    }

    cart.items = cart.items.filter((i) => String(i.productId) !== String(productId));

    // Save with retry
    let saved = false;
    let retries = 3;
    while (!saved && retries > 0) {
      try {
        await cart.save();
        saved = true;
      } catch (err) {
        if (err.name === 'VersionError' && retries > 1) {
          cart = await Cart.findOne({ userId: req.user.id });
          cart.items = cart.items.filter((i) => String(i.productId) !== String(productId));
          retries--;
        } else {
          throw err;
        }
      }
    }

    res.json(cart);
  } catch (error) {
    console.error("Error in remove from cart:", error);
    res.status(500).json({ message: "Failed to remove from cart" });
  }
});

router.post("/clear", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    if (cart && cart.items.length > 0) {
      for (const item of cart.items) {
        const product = await Product.findById(item.productId);
        if (product) {
          product.stock += item.qty;
          await product.save();
        }
      }
    }

    await Cart.findOneAndUpdate({ userId: req.user.id }, { items: [] }, { upsert: true });
    res.json({ ok: true });
  } catch (error) {
    console.error("Error in clear cart:", error);
    res.status(500).json({ message: "Failed to clear cart" });
  }
});

module.exports = router;
