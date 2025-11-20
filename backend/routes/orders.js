const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/product");
const Activity = require("../models/Activity");

const router = express.Router();

// POST /orders  -> place an order
router.post("/", async (req, res) => {
  try {
    const { customerEmail, items, deliveryAddress, contactPhone } = req.body;
    if (!customerEmail || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "customerEmail and items are required" });
    }

    // Build order items with product validation
    const normalizedEmail = (customerEmail || "").toLowerCase().trim();
    const orderItems = [];
    let total = 0;
    for (const it of items) {
      if (!it.productId || !it.qty || it.qty <= 0) {
        return res.status(400).json({ success: false, message: "Each item requires productId and qty>0" });
      }
      const prod = await Product.findById(it.productId);
      if (!prod) return res.status(404).json({ success: false, message: `Product not found: ${it.productId}` });
      if (prod.stock !== undefined && prod.stock < it.qty) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${prod.name}` });
      }
      const qty = Number(it.qty);
      orderItems.push({
        productId: prod._id,
        name: prod.name,
        price: prod.price,
        qty,
        seller: prod.seller,
        image: prod.image || "",
      });
      total += (prod.price || 0) * qty;

      // Decrease stock
      if (prod.stock !== undefined) {
        prod.stock -= qty;
        await prod.save();
      }
    }

    // simple delivery date estimate: +5 days
    const deliveryDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
    const ord = new Order({ customerEmail: normalizedEmail, items: orderItems, total, deliveryAddress: deliveryAddress || "", contactPhone: contactPhone || "", deliveryDate });
    await ord.save();

    // Log activities for customer and notify each seller
    try {
      await Activity.create({
        actorEmail: normalizedEmail,
        actorRole: "customer",
        type: "order_placed",
        description: `Order placed with ${orderItems.length} item(s)`,
        metadata: { orderId: String(ord._id), total },
      });

      // One activity per involved seller
      const sellers = [...new Set(orderItems.map(i => i.seller))];
      const sellerActivities = sellers.map(sellerEmail => ({
        actorEmail: sellerEmail,
        actorRole: "seller",
        type: "order_received",
        description: `Order received from ${normalizedEmail}`,
        metadata: { orderId: String(ord._id) },
      }));
      if (sellerActivities.length) await Activity.insertMany(sellerActivities);
    } catch (logErr) {
      console.error("Failed to log order activities", logErr);
    }

    res.status(201).json({ success: true, message: "Order placed", orderId: ord._id, deliveryDate: ord.deliveryDate });
  } catch (err) {
    console.error("POST /orders error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /orders?customer=email -> list customer orders; ?seller=email -> orders containing seller's items
router.get("/", async (req, res) => {
  try {
    const customer = (req.query.customer || "").toLowerCase().trim();
    const seller = (req.query.seller || "").toLowerCase().trim();
    let orders;
    if (customer) {
      orders = await Order.find({ customerEmail: customer }).sort({ createdAt: -1 }).lean();
    } else if (seller) {
      orders = await Order.find({ "items.seller": seller }).sort({ createdAt: -1 }).lean();
    } else {
      orders = await Order.find().sort({ createdAt: -1 }).lean();
    }
    res.json(orders);
  } catch (err) {
    console.error("GET /orders error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;


