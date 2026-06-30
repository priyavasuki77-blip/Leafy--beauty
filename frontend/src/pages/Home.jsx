import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/Button';
import api from '../services/api';
import { ShoppingCart, Heart, ArrowRight } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products?limit=4');
        setFeaturedProducts(data.products);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <MainLayout>
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-primary-900/10 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1416870230247-d0e99eb6c7fa?auto=format&fit=crop&q=80&w=2000"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow-lg">Bring Nature into Your Home</h1>
            <p className="text-xl mb-8 text-white/90">Discover a wide range of indoor and outdoor plants, fresh flowers, and decorative pots to brighten up your living space.</p>
            <div className="flex space-x-4">
              <Link to="/shop"><Button className="!px-8 !py-3 !text-lg">Shop Now</Button></Link>
              <Link to="/about"><Button variant="secondary" className="!px-8 !py-3 !text-lg">Learn More</Button></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
            <p className="text-gray-600">Our hand-picked favorites for this season.</p>
          </div>
          <Link to="/shop" className="text-primary-600 font-semibold flex items-center hover:underline">
            View All <ArrowRight size={20} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            [1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 bg-gray-100 rounded-2xl animate-pulse"></div>
            ))
          ) : (
            featuredProducts.map((product) => (
              <motion.div
                key={product._id}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <Link to={`/product/${product._id}`}>
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                </Link>
                <div className="p-5">
                  <span className="text-xs text-primary-600 font-bold uppercase tracking-wider">{product.category?.name}</span>
                  <Link to={`/product/${product._id}`}>
                    <h3 className="text-lg font-bold text-gray-900 mt-1 mb-2 hover:text-primary-600 transition-colors">{product.name}</h3>
                  </Link>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-primary-700">${product.price}</span>
                    <div className="flex space-x-2">
                      <button className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-red-500 transition-colors">
                        <Heart size={18} />
                      </button>
                      <button className="p-2 bg-primary-50 rounded-full text-primary-600 hover:bg-primary-600 hover:text-white transition-all">
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
