const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        title: String,
        pricePKR: Number,
        qty: Number
      }
    ],
    totalPKR: { type: Number, required: true },
    status: { type: String, enum: ["placed", "processing", "delivered"], default: "placed" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
