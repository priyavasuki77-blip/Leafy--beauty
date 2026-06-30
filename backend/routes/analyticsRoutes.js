const express = require('express');
const router = express.Router();
const { getAdminDashboardData } = require('../controllers/analyticsController');
router.get('/dashboard', getAdminDashboardData);
module.exports = router;
