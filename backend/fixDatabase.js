const mongoose = require("mongoose");

async function fixDatabase() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect("mongodb://127.0.0.1:27017/mydb");
    console.log("✅ Connected!");
    
    // Drop the problematic email index
    console.log("\n🔧 Fixing users collection...");
    try {
      await mongoose.connection.db.collection('users').dropIndex('email_1');
      console.log("✅ Dropped old email index");
    } catch (err) {
      console.log("ℹ️  Email index doesn't exist (that's okay)");
    }
    
    // Ensure correct indexes
    const User = require("./models/User");
    await User.collection.dropIndexes();
    await User.createIndexes();
    console.log("✅ Recreated correct indexes");
    
    // Check admin user
    const admin = await User.findOne({ name: "admin_123" });
    if (!admin) {
      const bcrypt = require("bcryptjs");
      const hash = bcrypt.hashSync("12345", 10);
      await User.create({
        name: "admin_123",
        password: hash,
        role: "admin"
      });
      console.log("✅ Admin user created");
    } else {
      console.log("✅ Admin user already exists");
    }
    
    console.log("\n🎉 Database fixed successfully!");
    
  } catch (err) {
    console.error("\n❌ Error:", err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

fixDatabase();
