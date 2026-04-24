const mongoose = require("mongoose");

async function connectDB(MONGO_URI) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
}

module.exports = connectDB;
