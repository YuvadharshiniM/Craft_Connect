const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const MONGO_URI = "mongodb://localhost:27017/fullstack"; // Change to your DB name if different

async function createAdmin() {
  await mongoose.connect(MONGO_URI);
  const exists = await User.findOne({ name: "admin_123" });
  if (!exists) {
    const hash = bcrypt.hashSync("12345", 10);
    await User.create({
      name: "admin_123",
      password: hash,
      role: "admin"
    });
    console.log("Admin user 'admin_123' created.");
  } else {
    console.log("Admin user 'admin_123' already exists.");
  }
  await mongoose.disconnect();
}

createAdmin();
