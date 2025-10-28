const Order = require("../models/Order");

// Create an order
exports.createOrder = async (req, res) => {
  try {
    const { user, service, quantity } = req.body;
    const order = await Order.create({ user, service, quantity });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("service", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};