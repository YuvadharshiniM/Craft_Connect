const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  email: { type: String, lowercase: true, trim: true },
  name: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ["admin", "customer", "seller"], lowercase: true },
  businessName: { type: String },
  contactPhone: { type: String },
  businessAddress: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
