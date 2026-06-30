const Order = require('../models/Order');
exports.getAdminDashboardData = async (req, res) => {
  res.json({ success: true, totalSales: 1000, totalOrders: 10, totalUsers: 5, totalProducts: 20 });
};
