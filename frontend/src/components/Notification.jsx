import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';

const Notification = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, x: 50 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, scale: 0.5 }}
      className="fixed bottom-8 right-8 z-[100] bg-white rounded-2xl shadow-2xl border border-primary-100 p-5 flex items-center space-x-4 max-w-sm"
    >
      <div className="bg-primary-100 p-2 rounded-full text-primary-600">
        <Bell size={24} />
      </div>
      <div className="flex-1">
        <p className="text-gray-900 font-medium">{message}</p>
      </div>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
        <X size={20} />
      </button>
    </motion.div>
  );
};

export default Notification;
