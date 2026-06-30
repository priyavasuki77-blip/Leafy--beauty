import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';
import Button from '../../components/Button';

const CategoryManagement = () => {
  const [cats, setCats] = useState([]);
  useEffect(() => {
    api.get('/categories').then(({ data }) => setCats(data.categories));
  }, []);

  return (
    <AdminLayout>
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Categories</h1>
        <Button>Add Category</Button>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {cats.map(c => <div key={c._id} className="bg-white p-6 rounded-3xl shadow-sm border font-bold">{c.name}</div>)}
      </div>
    </AdminLayout>
  );
};

export default CategoryManagement;
