import React, { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import api from '../services/api';

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get('/users/me').then(({ data }) => setUser(data.user));
  }, []);

  if (!user) return <MainLayout><div className="p-20 text-center">Loading...</div></MainLayout>;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>
        <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-4">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      </div>
    </MainLayout>
  );
};

export default Profile;
