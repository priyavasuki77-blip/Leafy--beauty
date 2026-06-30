import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Invoice from './pages/Invoice';
import AdminDashboard from './pages/admin/Dashboard';
import ProductManagement from './pages/admin/ProductManagement';
import CategoryManagement from './pages/admin/CategoryManagement';
import OrderManagement from './pages/admin/OrderManagement';
import UserManagement from './pages/admin/UserManagement';
import PrivateRoute from './components/PrivateRoute';
import useSocket from './hooks/useSocket';
import Notification from './components/Notification';
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

function App() {
  const socket = useSocket();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (socket) {
      socket.on('product_updated', (product) => {
        setNotifications(prev => [...prev, `Price updated for ${product.name}`]);
      });
      socket.on('order_status_updated', (data) => {
        setNotifications(prev => [...prev, `Order #${data.orderId.slice(-6)} status: ${data.status}`]);
      });
    }
  }, [socket]);

  return (
    <div className="App">
      <AnimatePresence>
        {notifications.map((msg, index) => (
          <Notification
            key={index}
            message={msg}
            onClose={() => setNotifications(prev => prev.filter((_, i) => i !== index))}
          />
        ))}
      </AnimatePresence>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Admin Login (Hidden from nav) */}
        <Route path="/admin/login" element={<Login />} />

        {/* User Protected Routes */}
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
        <Route path="/order-success" element={<PrivateRoute><OrderSuccess /></PrivateRoute>} />
        <Route path="/invoice/:id" element={<Invoice />} />

        {/* Admin Protected Routes */}
        <Route path="/admin/dashboard" element={<PrivateRoute adminOnly={true}><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/products" element={<PrivateRoute adminOnly={true}><ProductManagement /></PrivateRoute>} />
        <Route path="/admin/categories" element={<PrivateRoute adminOnly={true}><CategoryManagement /></PrivateRoute>} />
        <Route path="/admin/orders" element={<PrivateRoute adminOnly={true}><OrderManagement /></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute adminOnly={true}><UserManagement /></PrivateRoute>} />
      </Routes>
    </div>
  );
}

export default App;
