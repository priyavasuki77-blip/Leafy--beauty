import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../services/api';
import { loginSuccess } from '../services/slices/authSlice';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', form);
      dispatch(loginSuccess(data));
      navigate('/');
    } catch (error) {
      alert('Registration failed');
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <form onSubmit={handleSubmit} className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border space-y-4">
          <h2 className="text-3xl font-bold text-center">Register</h2>
          <Input label="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <Button type="submit" className="w-full">Register</Button>
          <p className="text-center text-sm">Already have an account? <Link to="/login" className="text-primary-600">Login</Link></p>
        </form>
      </div>
    </MainLayout>
  );
};

export default Register;
