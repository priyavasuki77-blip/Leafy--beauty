import React from 'react';
const Input = ({ label, ...props }) => (
  <div className="flex flex-col space-y-1">
    {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
    <input className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" {...props} />
  </div>
);
export default Input;
