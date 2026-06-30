import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, Heart, User, Search } from 'lucide-react';
const Navbar = () => {
  const { isAuthenticated } = useSelector(state => state.auth);
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary-700">BloomNest</Link>
        <div className="flex space-x-6 items-center">
          <Link to="/shop">Shop</Link>
          <Link to="/cart"><ShoppingCart size={20} /></Link>
          {isAuthenticated ? <Link to="/profile"><User size={20} /></Link> : <Link to="/login">Login</Link>}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
