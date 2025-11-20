const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/product");
const ordersRoutes = require("./routes/orders");
const activitiesRoutes = require("./routes/activities");
const adminRoutes = require("./routes/admin");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
  .then(async () => {
    console.log("✅ MongoDB Connected");
    // Bootstrap default admin if not exists
    try {
      const User = require("./models/User");
      const bcrypt = require("bcryptjs");
      const exists = await User.findOne({ name: "admin_123" });
      if (!exists) {
        const hash = bcrypt.hashSync("12345", 10);
        await User.create({ name: "admin_123", password: hash, role: "admin" });
        console.log("👑 Default admin 'admin_123' created with password '12345'.");
      }
    } catch (e) {
      console.error("Failed to bootstrap admin user:", e.message);
    }
  })
  .catch(err => console.log(err));

// Add a simple request logger (prints every incoming request)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// Serve frontend static files but do NOT auto-serve index.html (so our explicit GET / wins)
app.use(express.static(path.join(__dirname, "..", "frontend"), { index: false }));

// Ensure GET / returns the login page and log when it's served
app.get("/", (req, res) => {
  const filePath = path.join(__dirname, "..", "frontend", "login.html");
  console.log("Root handler: sending", filePath);
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      if (!res.headersSent) res.status(500).send("Failed to load page");
    }
  });
});

// Mount auth routes under /api/auth so they don't override GET /
app.use("/api/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/orders", ordersRoutes);
app.use("/activities", activitiesRoutes);
app.use("/admin", adminRoutes);

// Handle 404 - Not Found
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Internal Server Error");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
