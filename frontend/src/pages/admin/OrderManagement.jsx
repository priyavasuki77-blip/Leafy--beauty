import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    api.get('/orders/admin/all').then(({ data }) => setOrders(data.orders));
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b"><tr><th className="p-4">Order ID</th><th className="p-4">Customer</th><th className="p-4">Status</th></tr></thead>
          <tbody>
            {orders.map(o => <tr key={o._id} className="border-b"><td className="p-4">#{o._id.slice(-6)}</td><td className="p-4">{o.user?.name}</td><td className="p-4">{o.orderStatus}</td></tr>)}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default OrderManagement;
