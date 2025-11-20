const express = require("express");
const Activity = require("../models/Activity");

const router = express.Router();

// GET /activities -> latest activities, optional ?limit, ?actorRole, ?actorEmail
router.get("/", async (req, res) => {
  try {
    const { actorRole, actorEmail } = req.query;
    const limit = Math.min(Number(req.query.limit) || 100, 500);
    const filter = {};
    if (actorRole) filter.actorRole = String(actorRole).toLowerCase();
    if (actorEmail) filter.actorEmail = String(actorEmail).toLowerCase();
    const items = await Activity.find(filter).sort({ createdAt: -1 }).limit(limit).lean();
    res.json(items);
  } catch (err) {
    console.error("GET /activities error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;


