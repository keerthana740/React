const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  type: {
    type: String,
    enum: ["standard", "premium"]
  },
  available: Boolean
});

module.exports = mongoose.model("Product", productSchema);
