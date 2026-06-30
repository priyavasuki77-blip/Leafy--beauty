import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../services/api';
import { loginSuccess } from '../services/slices/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      dispatch(loginSuccess(data));
      navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/');
    } catch (error) {
      alert('Login failed');
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <form onSubmit={handleSubmit} className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border space-y-6">
          <h2 className="text-3xl font-bold text-center">Login</h2>
          <Input label="Email" type="email" onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" className="w-full">Login</Button>
          <p className="text-center text-sm">Don't have an account? <Link to="/register" className="text-primary-600">Register</Link></p>
        </form>
      </div>
    </MainLayout>
  );
};

export default Login;
