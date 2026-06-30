import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../services/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    api.get('/users/admin/all').then(({ data }) => setUsers(data.users));
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Users</h1>
      <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b"><tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th></tr></thead>
          <tbody>
            {users.map(u => <tr key={u._id} className="border-b"><td className="p-4">{u.name}</td><td className="p-4">{u.email}</td><td className="p-4">{u.role}</td></tr>)}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default UserManagement;
