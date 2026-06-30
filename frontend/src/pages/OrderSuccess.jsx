import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => (
  <MainLayout>
    <div className="container mx-auto px-4 py-32 text-center">
      <CheckCircle size={80} className="text-green-500 mx-auto mb-6" />
      <h1 className="text-4xl font-bold mb-10">Order Success!</h1>
      <Link to="/profile"><Button>View Orders</Button></Link>
    </div>
  </MainLayout>
);

export default OrderSuccess;
