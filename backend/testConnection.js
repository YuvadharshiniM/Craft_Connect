const mongoose = require("mongoose");

// Test MongoDB connection
async function testConnection() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect("mongodb://127.0.0.1:27017/mydb");
    console.log("✅ MongoDB Connected Successfully!");
    
    // List all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("\n📂 Collections in database:");
    collections.forEach(col => {
      console.log(`  - ${col.name}`);
    });
    
    // Test User model
    const User = require("./models/User");
    const userCount = await User.countDocuments();
    console.log(`\n👥 Users in database: ${userCount}`);
    
    // Check if admin exists
    const admin = await User.findOne({ name: "admin_123" });
    if (admin) {
      console.log("✅ Admin user exists:", admin.name, "- Role:", admin.role);
    } else {
      console.log("❌ Admin user NOT found");
    }
    
    // Test Product model
    const Product = require("./models/product");
    const productCount = await Product.countDocuments();
    console.log(`\n📦 Products in database: ${productCount}`);
    
    // Test Order model
    const Order = require("./models/Order");
    const orderCount = await Order.countDocuments();
    console.log(`\n🛒 Orders in database: ${orderCount}`);
    
    // Test Activity model
    const Activity = require("./models/Activity");
    const activityCount = await Activity.countDocuments();
    console.log(`\n📊 Activities in database: ${activityCount}`);
    
    console.log("\n✅ All models loaded successfully!");
    console.log("\n🎉 Database connection test PASSED!");
    
  } catch (err) {
    console.error("\n❌ Error:", err.message);
    console.error("\nFull error:", err);
  } finally {
    await mongoose.connection.close();
    console.log("\n🔌 Connection closed");
    process.exit(0);
  }
}

testConnection();
