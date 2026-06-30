const express = require('express');
const router = express.Router();
const { newOrder, myOrders, allOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
router.post('/new', protect, newOrder);
router.get('/me', protect, myOrders);
router.get('/admin/all', protect, allOrders);
module.exports = router;
