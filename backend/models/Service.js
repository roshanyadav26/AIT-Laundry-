const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },  // e.g., "Wash & Fold"
    price: { type: Number, required: true }, // e.g., 50 per kg
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
