const Product = require('../models/Product');
exports.getProducts = async (req, res) => {
  const products = await Product.find().populate('category');
  res.json({ success: true, products });
};
exports.getProductDetails = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category');
  res.json({ success: true, product });
};
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
};
