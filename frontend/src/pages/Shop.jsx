import React, { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { Search, Filter, ShoppingCart, Heart } from 'lucide-react';
import Button from '../components/Button';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', search: '', minPrice: '', maxPrice: '', sort: 'newest' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get('/categories'),
          api.get(`/products?search=${filters.search}&category=${filters.category}&minPrice=${filters.minPrice}&maxPrice=${filters.maxPrice}&sort=${filters.sort}`)
        ]);
        setCategories(catRes.data.categories);
        setProducts(prodRes.data.products);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchData();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 space-y-8">
          <h3 className="text-lg font-bold flex items-center"><Filter size={18} className="mr-2" /> Filters</h3>
          <div className="space-y-4">
             <input type="text" name="search" placeholder="Search..." onChange={handleFilterChange} className="w-full p-2 border rounded-lg" />
             <select name="category" onChange={handleFilterChange} className="w-full p-2 border rounded-lg">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
             </select>
          </div>
        </aside>
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map(p => (
              <div key={p._id} className="bg-white rounded-2xl shadow-sm border p-4">
                <Link to={`/product/${p._id}`}><img src={p.images[0]} alt="" className="w-full h-48 object-cover rounded-xl mb-4" /></Link>
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-primary-600 font-bold">${p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Shop;
