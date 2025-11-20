const express = require("express");
const bcrypt = require("bcryptjs"); // bcryptjs is compatible and already used in your project
const User = require("../models/User");
const Activity = require("../models/Activity");

const router = express.Router();

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, password, role, email } = req.body;
    if (!name || !password || !role) {
      return res.status(400).json({ success: false, message: "Name, password and role are required" });
    }
    // DO NOT block admin signup here!
    const existing = await User.findOne({ name: name.toLowerCase() });
    if (existing) {
      return res.status(409).json({ success: false, message: "Username already exists" });
    }
    const hash = bcrypt.hashSync(password, 10);
    const user = new User({
      name: name.toLowerCase(),
      email: email ? String(email).toLowerCase() : undefined,
      password: hash,
      role: role.toLowerCase()
    });
    await user.save();
    try {
      await Activity.create({
        actorEmail: email ? String(email).toLowerCase() : name.toLowerCase(),
        actorRole: (role || "").toLowerCase(),
        type: "user_registered",
        description: `New ${role} registered`,
        metadata: { name, email },
      });
    } catch (logErr) {
      console.error("Failed to log register activity", logErr);
    }
    res.status(201).json({ success: true, message: "User registered" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { name, password, role, email } = req.body;
    if (!name || !password || !role)
      return res
        .status(400)
        .json({ success: false, message: "Username, password and role are required" });

    const user = await User.findOne({ name: name.toLowerCase() });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    // Use async bcryptjs compare
    let match = false;
    try {
      match = await bcrypt.compare(password, user.password);
    } catch (e) {
      match = false;
    }
    if (!match) {
      if (password === user.password) {
        match = true;
        try {
          const newHash = bcrypt.hashSync(password, 10);
          const normalizedRole = (user.role || "").toLowerCase();
          await User.updateOne(
            { _id: user._id },
            { $set: { password: newHash, role: normalizedRole } }
          );
          console.log("Upgraded plaintext password to hashed for:", user.name);
        } catch (err) {
          console.error("Failed to upgrade password for", user.name, err);
        }
      }
    }
    if (!match)
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    const storedRole = (user.role || "").toLowerCase();
    if (storedRole !== (role || "").toLowerCase())
      return res
        .status(403)
        .json({ success: false, message: "Role mismatch" });
    try {
      // If a new email was provided at login (from the 'gamil' input), persist it
      if (email && String(email).toLowerCase() !== (user.email || '').toLowerCase()) {
        try {
          user.email = String(email).toLowerCase();
          await user.save();
        } catch (upErr) {
          console.error('Failed to update user email at login for', user.name, upErr);
        }
      }
      await Activity.create({
        actorEmail: user.email || user.name,
        actorRole: storedRole,
        type: "user_logged_in",
        description: `User logged in as ${storedRole}`,
      });
    } catch (logErr) {
      console.error("Failed to log login activity", logErr);
    }
    res.json({
      success: true,
      message: "Login successful",
      role: storedRole,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET /api/auth/all-users
// Returns all users (no passwords) and total count. Requires simple role check:
// either ?role=admin or X-Role: admin header.
router.get("/all-users", async (req, res) => {
  try {
    const roleFromQuery = (req.query.role || "").toLowerCase();
    const roleFromHeader = (req.headers["x-role"] || "").toLowerCase();
    const role = roleFromQuery || roleFromHeader;

    if (role !== "admin") {
      return res.status(403).json({ success: false, message: "Forbidden: admin role required" });
    }

    const users = await User.find().sort({ createdAt: -1 }).lean();
    const safe = users.map(u => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt
    }));

    res.json({ success: true, count: safe.length, users: safe });
  } catch (err) {
    console.error("Failed to fetch users:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// POST /api/auth/update-profile
router.post("/update-profile", async (req, res) => {
  try {
    const { name, businessName, contactPhone, businessAddress, role, email } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: "Username is required" });
    }
    const user = await User.findOne({ name: name.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    // Update user with additional fields
    user.businessName = businessName;
    user.contactPhone = contactPhone;
    user.businessAddress = businessAddress;
    if (email) user.email = String(email).toLowerCase();
    await user.save();
    res.json({ success: true, message: "Profile updated successfully" });
  } catch (err) {
    console.error("Failed to update profile:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
