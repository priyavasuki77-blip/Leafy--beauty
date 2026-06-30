import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    api.get('/analytics/dashboard').then(({ data }) => setStats(data));
  }, []);

  if (!stats) return <AdminLayout>Loading...</AdminLayout>;

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border text-center"><p className="text-gray-500">Total Sales</p><h3 className="text-2xl font-bold">${stats.totalSales}</h3></div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border text-center"><p className="text-gray-500">Orders</p><h3 className="text-2xl font-bold">{stats.totalOrders}</h3></div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border text-center"><p className="text-gray-500">Users</p><h3 className="text-2xl font-bold">{stats.totalUsers}</h3></div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border text-center"><p className="text-gray-500">Products</p><h3 className="text-2xl font-bold">{stats.totalProducts}</h3></div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
