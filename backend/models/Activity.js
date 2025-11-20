const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    actorEmail: { type: String, required: true, lowercase: true, trim: true },
    actorRole: { type: String, required: true, enum: ["admin", "customer", "seller"], lowercase: true },
    type: { type: String, required: true },
    description: { type: String, default: "" },
    metadata: { type: Object, default: {} },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);


