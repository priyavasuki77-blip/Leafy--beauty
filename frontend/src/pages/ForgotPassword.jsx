import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/forgot-password', { email });
      setMessage('Password reset link sent to your email.');
    } catch (error) {
      setMessage('Error sending reset link.');
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100 text-center">
          <h2 className="text-3xl font-bold mb-4">Forgot Password</h2>
          <p className="text-gray-500 mb-8">Enter your email and we'll send you a link to reset your password.</p>
          {message && <div className="mb-4 text-green-600 font-medium">{message}</div>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">Send Reset Link</Button>
          </form>
        </div>
      </div>
    </MainLayout>
  );
};

export default ForgotPassword;
