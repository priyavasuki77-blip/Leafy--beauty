const Order = require('../models/Order');
exports.newOrder = async (req, res) => {
  const order = await Order.create({ ...req.body, user: req.user._id });
  res.status(201).json({ success: true, order });
};
exports.myOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json({ success: true, orders });
};
exports.allOrders = async (req, res) => {
  const orders = await Order.find().populate('user');
  res.json({ success: true, orders });
};
