const Service = require("../models/Service");

// Create a service
exports.createService = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const service = await Service.create({ name, price, description });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all services
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
