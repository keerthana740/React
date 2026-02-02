const express = require("express");
const Product = require("../models/product");
const auth = require("../middleware/authmiddleware");
const role = require("../middleware/rolemiddleware");

const router = express.Router();

router.get("/standard", auth, async (req, res) => {
  const products = await Product.find({ type: "standard" });
  res.json(products);
});

router.get("/premium", auth, role("admin"), async (req, res) => {
  const products = await Product.find({ type: "premium" });
  res.json(products);
});

router.post("/", auth, role("admin"), async (req, res) => {
  await Product.create(req.body);
  res.json({ message: "Product added" });
});

module.exports = router;
