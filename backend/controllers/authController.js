const User = require('../models/User');
const jwt = require('jsonwebtoken');
const genToken = (id) => jwt.sign({ id }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1d' });
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password });
  res.status(201).json({ success: true, accessToken: genToken(user._id), user });
};
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.comparePassword(password))) {
    res.json({ success: true, accessToken: genToken(user._id), user });
  } else res.status(401).json({ message: 'Invalid credentials' });
};
