const express = require("express");
const Product = require("../models/product");
const Order = require("../models/Order");
const User = require("../models/User");
const router = express.Router();

// GET /admin/products-stats
router.get("/products-stats", async (req, res) => {
  try {
    const products = await Product.find().lean();
    // For each product, count orders
    const stats = await Promise.all(products.map(async (prod) => {
      const orderCount = await Order.countDocuments({ "items.productId": prod._id });
      return {
        ...prod,
        orderCount
      };
    }));
    res.json(stats);
  } catch (err) {
    console.error("GET /admin/products-stats error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /admin/products-summary -> aggregated counts per category
router.get('/products-summary', async (req, res) => {
  try {
    // Get distinct categories
    const categories = await Product.distinct('category');
    const summary = [];
    for (const cat of categories) {
      const catName = cat || 'Uncategorized';
      const prods = await Product.find({ category: cat }).select('_id').lean();
      const prodIds = prods.map(p => p._id);
      const productCount = prods.length;
      const orderCount = prodIds.length ? await Order.countDocuments({ 'items.productId': { $in: prodIds } }) : 0;
      summary.push({ category: catName, productCount, orderCount });
    }
    res.json(summary);
  } catch (err) {
    console.error('GET /admin/products-summary error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /admin/product/:id -> remove product permanently
router.delete('/product/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const prod = await Product.findByIdAndDelete(id);
    if (!prod) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    console.error('DELETE /admin/product/:id error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /admin/user/:id -> remove user permanently
router.delete('/user/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, message: 'User deleted' });
  } catch (err) {
    console.error('DELETE /admin/user/:id error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;

