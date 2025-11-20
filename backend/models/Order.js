const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
    seller: { type: String, required: true, lowercase: true, trim: true },
    image: { type: String, default: "" },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customerEmail: { type: String, required: true, lowercase: true, trim: true },
    items: { type: [orderItemSchema], default: [] },
    total: { type: Number, required: true },
    status: { type: String, enum: ["placed", "processing", "shipped", "delivered", "cancelled"], default: "placed" },
    deliveryAddress: { type: String, default: "" },
    contactPhone: { type: String, default: "" },
    deliveryDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);


