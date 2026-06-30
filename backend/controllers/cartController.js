const Cart = require('../models/Cart');
exports.getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('cartItems.product');
  res.json({ success: true, cart: cart || { cartItems: [] } });
};
exports.addToCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, cartItems: [] });
  cart.cartItems.push(req.body);
  await cart.save();
  res.json({ success: true, cart });
};
