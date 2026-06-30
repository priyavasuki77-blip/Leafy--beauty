import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Package, List, ShoppingBag, Users, Home } from 'lucide-react';
const AdminLayout = ({ children }) => (
  <div className="flex min-h-screen bg-gray-100">
    <aside className="w-64 bg-white shadow-md p-6 space-y-4">
      <Link to="/admin/dashboard" className="flex items-center space-x-2"><LayoutDashboard /><span>Dashboard</span></Link>
      <Link to="/admin/products" className="flex items-center space-x-2"><Package /><span>Products</span></Link>
      <Link to="/admin/categories" className="flex items-center space-x-2"><List /><span>Categories</span></Link>
      <Link to="/admin/orders" className="flex items-center space-x-2"><ShoppingBag /><span>Orders</span></Link>
      <Link to="/admin/users" className="flex items-center space-x-2"><Users /><span>Users</span></Link>
      <Link to="/" className="flex items-center space-x-2 border-t pt-4"><Home /><span>View Site</span></Link>
    </aside>
    <main className="flex-1 p-8">{children}</main>
  </div>
);
export default AdminLayout;
