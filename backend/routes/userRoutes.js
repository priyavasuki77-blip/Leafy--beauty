const express = require('express');
const router = express.Router();
const { getUserProfile, getAllUsers } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
router.get('/me', protect, getUserProfile);
router.get('/admin/all', protect, getAllUsers);
module.exports = router;
