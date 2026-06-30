const User = require('../models/User');
exports.getUserProfile = async (req, res) => { res.json({ success: true, user: req.user }); };
exports.getAllUsers = async (req, res) => { res.json({ success: true, users: await User.find() }); };
