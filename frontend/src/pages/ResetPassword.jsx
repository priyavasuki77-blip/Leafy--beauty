import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../services/api';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) return alert('Passwords do not match');
    try {
      await api.put(`/auth/reset-password/${token}`, { password });
      alert('Password reset successful!');
      navigate('/login');
    } catch (error) {
      alert('Reset failed or token expired');
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100 text-center">
          <h2 className="text-3xl font-bold mb-8">Reset Password</h2>
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <Input
              label="New Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">Reset Password</Button>
          </form>
        </div>
      </div>
    </MainLayout>
  );
};

export default ResetPassword;
