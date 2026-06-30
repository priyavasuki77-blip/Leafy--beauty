import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { Printer } from 'lucide-react';

const Invoice = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data.order);
      } catch (error) {
        console.error(error);
      }
    };
    fetchOrder();
  }, [id]);

  if (!order) return <div className="p-20 text-center">Loading Invoice...</div>;

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-gray-100 print:shadow-none print:border-none print:p-0">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl font-bold text-primary-700">BloomNest</h1>
            <p className="text-gray-500 mt-2">Flower & Plant Store</p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold">INVOICE</h2>
            <p className="text-gray-500">Order ID: #{order._id.slice(-6).toUpperCase()}</p>
            <p className="text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 mb-12 pb-12 border-b">
          <div>
            <h3 className="font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm">Billed To:</h3>
            <p className="font-bold text-lg">{order.user.name}</p>
            <p className="text-gray-600">{order.shippingAddress.address}</p>
            <p className="text-gray-600">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p className="text-gray-600">{order.shippingAddress.country}</p>
            <p className="text-gray-600">{order.shippingAddress.phoneNo}</p>
          </div>
          <div className="text-right">
            <h3 className="font-bold text-gray-900 mb-2 uppercase tracking-wider text-sm">Ship To:</h3>
            <p className="font-bold text-lg">{order.user.name}</p>
            <p className="text-gray-600">{order.shippingAddress.address}</p>
            <p className="text-gray-600">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p className="text-gray-600">{order.shippingAddress.country}</p>
          </div>
        </div>

        <table className="w-full text-left mb-12">
          <thead className="border-b">
            <tr className="text-gray-500 text-sm">
              <th className="py-4">Description</th>
              <th className="py-4 text-center">Quantity</th>
              <th className="py-4 text-right">Unit Price</th>
              <th className="py-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {order.orderItems.map((item, idx) => (
              <tr key={idx}>
                <td className="py-4 font-bold">{item.name}</td>
                <td className="py-4 text-center">{item.quantity}</td>
                <td className="py-4 text-right">${item.price.toFixed(2)}</td>
                <td className="py-4 text-right">${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-64 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${order.itemsPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>${order.shippingPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (GST)</span>
              <span>${order.taxPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t pt-3 text-primary-700">
              <span>Grand Total</span>
              <span>${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t pt-8 text-center text-gray-500 text-sm">
          <p>Thank you for shopping with BloomNest!</p>
          <p>If you have any questions, please contact us at support@bloomnest.com</p>
        </div>

        <div className="mt-8 flex justify-center print:hidden">
           <button
             onClick={() => window.print()}
             className="flex items-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors"
           >
             <Printer size={20} />
             <span>Print Invoice</span>
           </button>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
