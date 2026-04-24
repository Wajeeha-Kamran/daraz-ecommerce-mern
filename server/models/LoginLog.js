const mongoose = require("mongoose");

const loginLogSchema = new mongoose.Schema(
  {
    provider: { type: String, enum: ["account", "gmail", "facebook"], required: true },
    email: { type: String, required: true },
    success: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("LoginLog", loginLogSchema);
