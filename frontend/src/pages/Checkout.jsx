import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../services/api';
import { loadRazorpay } from '../services/paymentService';

const Checkout = () => {
  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [shippingInfo, setShippingInfo] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phoneNo: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);

  const subtotal = cart.cartItems.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);
  const totalPrice = subtotal * 1.18;

  const handleInputChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    if (!shippingInfo.address || !shippingInfo.city || !shippingInfo.postalCode || !shippingInfo.phoneNo) {
        alert('Please fill all shipping details');
        return;
    }
    setLoading(true);

    try {
      if (paymentMethod === 'Razorpay') {
        const res = await loadRazorpay();
        if (!res) {
          alert('Razorpay SDK failed to load');
          setLoading(false);
          return;
        }

        const { data } = await api.post('/payment/razorpay/process', { amount: Math.round(totalPrice * 100) });

        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: data.order.amount,
          currency: data.order.currency,
          name: "BloomNest",
          description: "Order Payment",
          order_id: data.order.id,
          handler: async (response) => {
            await createOrder(response.razorpay_payment_id, 'Paid');
          },
          prefill: {
            name: user.name,
            email: user.email,
            contact: shippingInfo.phoneNo
          },
          theme: {
            color: "#22c55e"
          }
        };
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
      } else {
        await createOrder('N/A', paymentMethod === 'COD' ? 'Pending' : 'Paid');
      }
    } catch (error) {
      console.error(error);
      alert('Payment initialization failed');
      setLoading(false);
    }
  };

  const createOrder = async (paymentId, paymentStatus) => {
    try {
      const orderData = {
        orderItems: cart.cartItems.map(item => ({
          name: item.product.name,
          quantity: item.quantity,
          image: item.product.images[0],
          price: item.product.price,
          product: item.product._id
        })),
        shippingAddress: shippingInfo,
        itemsPrice: subtotal,
        taxPrice: subtotal * 0.18,
        shippingPrice: 0,
        totalPrice: totalPrice,
        paymentInfo: {
          id: paymentId,
          method: paymentMethod,
          status: paymentStatus
        }
      };

      const { data } = await api.post('/orders/new', orderData);
      if (data.success) {
        navigate('/order-success');
      }
    } catch (error) {
      console.error(error);
      alert('Order placement failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-10">Checkout</h1>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-10">
            <section>
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Address" name="address" value={shippingInfo.address} onChange={handleInputChange} className="md:col-span-2" />
                <Input label="City" name="city" value={shippingInfo.city} onChange={handleInputChange} />
                <Input label="Postal Code" name="postalCode" value={shippingInfo.postalCode} onChange={handleInputChange} />
                <Input label="Country" name="country" value={shippingInfo.country} onChange={handleInputChange} />
                <Input label="Phone Number" name="phoneNo" value={shippingInfo.phoneNo} onChange={handleInputChange} />
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['COD', 'Razorpay', 'Stripe'].map((method) => (
                  <label key={method} className={`border-2 p-4 rounded-2xl cursor-pointer flex flex-col items-center justify-center space-y-2 ${paymentMethod === method ? 'border-primary-600 bg-primary-50' : 'border-gray-100'}`}>
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="hidden"
                    />
                    <span className="font-bold">{method}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <div className="w-full lg:w-96">
            <div className="bg-gray-50 p-8 rounded-3xl sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4 mb-8">
                {cart.cartItems.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.product.name} x {item.quantity}</span>
                    <span className="font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary-700">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={handlePlaceOrder} className="w-full !py-4 mt-8" disabled={loading}>
                {loading ? 'Processing...' : 'Place Order'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Checkout;
