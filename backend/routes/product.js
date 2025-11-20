const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const Activity = require("../models/Activity");

// POST /products  -> create a product (with stock)
router.post("/", async (req, res) => {
  try {
    const { name, price, description, category, material, image, seller, stock } = req.body;
    if (!name || !price || !seller) {
      return res.status(400).json({ success: false, message: "name, price and seller are required" });
    }
    const prod = new Product({
      name: name.trim(),
      price: Number(price),
      description: description || "",
      category: category || "",
      material: material || "",
      image: image || "",
      seller: (seller || "").toLowerCase().trim(),
      stock: typeof stock === "number" ? stock : 0
    });
    await prod.save();
    try {
      await Activity.create({
        actorEmail: seller,
        actorRole: "seller",
        type: "product_created",
        description: `Product created: ${name}`,
        metadata: { productId: String(prod._id), name, price, category },
      });
    } catch (logErr) {
      console.error("Failed to log product create activity", logErr);
    }
    res.status(201).json({ success: true, message: "Product created", productId: prod._id });
  } catch (err) {
    console.error("POST /products error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// PATCH /products/:id/stock  -> seller updates stock
router.patch("/:id/stock", async (req, res) => {
  try {
    const { stock } = req.body;
    if (typeof stock !== "number" || stock < 0) {
      return res.status(400).json({ success: false, message: "Stock must be a non-negative number" });
    }
    const prod = await Product.findByIdAndUpdate(req.params.id, { stock }, { new: true });
    if (!prod) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, product: prod });
  } catch (err) {
    console.error("PATCH /products/:id/stock error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /products?seller=email -> list seller's products with stock
router.get("/", async (req, res) => {
  try {
    const seller = (req.query.seller || "").toLowerCase().trim();
    const filter = seller ? { seller } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
    res.json(products);
  } catch (err) {
    console.error("GET /products error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// PUT /products/:id  -> update product
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, category, material, image, seller } = req.body;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (name !== undefined) product.name = String(name).trim();
    if (price !== undefined) product.price = Number(price);
    if (description !== undefined) product.description = description || "";
    if (category !== undefined) product.category = category || "";
    if (material !== undefined) product.material = material || "";
    if (image !== undefined) product.image = image || "";

    await product.save();

    try {
      await Activity.create({
        actorEmail: (seller || product.seller || "").toLowerCase(),
        actorRole: "seller",
        type: "product_updated",
        description: `Product updated: ${product.name}`,
        metadata: { productId: String(product._id) },
      });
    } catch (logErr) {
      console.error("Failed to log product update activity", logErr);
    }

    res.json({ success: true, message: "Product updated", productId: product._id });
  } catch (err) {
    console.error("PUT /products/:id error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
