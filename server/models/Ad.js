const mongoose = require("mongoose");

const adSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    imageKey: { type: String, required: true }, 
    relatedCategorySlugs: [{ type: String, required: true }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ad", adSchema);
