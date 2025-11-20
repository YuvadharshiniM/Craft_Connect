const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  description: { type: String, default: "" },
  category: { type: String, default: "" },
  material: { type: String, default: "" },
  image: { type: String, default: "" },
  seller: { type: String, required: true, lowercase: true, trim: true }, // store seller email
  stock: { type: Number, required: true, default: 0 } // <--- added
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
