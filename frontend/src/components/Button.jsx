import React from 'react';
import { motion } from 'framer-motion';
const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', ...props }) => {
  const variants = { primary: 'bg-primary-600 text-white', secondary: 'bg-white text-primary-600 border' };
  return <motion.button whileTap={{ scale: 0.98 }} type={type} onClick={onClick} className={`px-6 py-2 rounded-full font-medium ${variants[variant]} ${className}`} {...props}>{children}</motion.button>;
};
export default Button;
