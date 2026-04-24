const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    pricePKR: { type: Number, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    imageUrl: { type: String, required: true },
    categorySlug: { type: String, required: true },
    description: { type: String, default: "" },
    stock: { type: Number, default: 50 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
