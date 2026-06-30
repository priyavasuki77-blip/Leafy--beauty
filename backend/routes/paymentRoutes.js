const express = require('express');
const router = express.Router();
router.post('/razorpay/process', (req, res) => res.json({ success: true, order: { id: '123', amount: 100, currency: 'INR' } }));
module.exports = router;
