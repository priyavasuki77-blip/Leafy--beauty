const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [{ name: String, quantity: Number, image: String, price: Number, product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' } }],
  shippingAddress: { address: String, city: String, postalCode: String, country: String, phoneNo: String },
  paymentInfo: { id: String, status: String, method: String },
  totalPrice: Number,
  orderStatus: { type: String, default: 'Pending' }
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);
