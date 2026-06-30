import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import api from '../services/api';
import { fetchCartSuccess } from '../services/slices/cartSlice';

const Cart = () => {
  const { cart } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    api.get('/cart').then(({ data }) => dispatch(fetchCartSuccess(data.cart)));
  }, [dispatch]);

  if (!cart.cartItems.length) return <MainLayout><div className="p-20 text-center">Cart is empty. <Link to="/shop" className="text-primary-600">Shop now</Link></div></MainLayout>;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-10">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            {cart.cartItems.map(item => (
              <div key={item._id} className="flex items-center gap-4 bg-white p-4 rounded-2xl border">
                <img src={item.product?.images[0]} className="w-20 h-20 object-cover rounded-lg" alt="" />
                <div className="flex-1 font-bold">{item.product?.name}</div>
                <div className="font-bold">${item.product?.price} x {item.quantity}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 p-8 rounded-3xl h-fit">
            <h2 className="text-xl font-bold mb-4">Summary</h2>
            <Link to="/checkout"><Button className="w-full">Checkout</Button></Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Cart;
