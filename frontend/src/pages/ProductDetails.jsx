import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import api from '../services/api';
import Button from '../components/Button';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => {
      setProduct(data.product);
      setLoading(false);
    });
  }, [id]);

  if (loading || !product) return <MainLayout><div className="p-20 text-center">Loading...</div></MainLayout>;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        <div className="flex-1"><img src={product.images[0]} alt="" className="w-full rounded-3xl" /></div>
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <p className="text-2xl font-bold text-primary-600">${product.price}</p>
          <p className="text-gray-600">{product.description}</p>
          <Button>Add to Cart</Button>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductDetails;
