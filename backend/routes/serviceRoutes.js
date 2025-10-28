const express = require("express");
const { createService, getServices } = require("../controllers/serviceController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, adminOnly, createService); // Only admin can add service
router.get("/", getServices); // Public (anyone can see services)

module.exports = router;
