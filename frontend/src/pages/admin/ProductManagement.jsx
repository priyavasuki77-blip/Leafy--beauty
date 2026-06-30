import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';
import Button from '../../components/Button';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api.get('/products?limit=100').then(({ data }) => setProducts(data.products));
  }, []);

  return (
    <AdminLayout>
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button>Add Product</Button>
      </div>
      <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b"><tr><th className="p-4">Name</th><th className="p-4">Price</th><th className="p-4">Stock</th></tr></thead>
          <tbody>
            {products.map(p => <tr key={p._id} className="border-b"><td className="p-4">{p.name}</td><td className="p-4">${p.price}</td><td className="p-4">{p.stock}</td></tr>)}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default ProductManagement;
