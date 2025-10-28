const express = require("express");
const { createOrder, getOrders } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createOrder);  // Only logged-in users
router.get("/", protect, getOrders);     // Only logged-in users can view orders

module.exports = router;
