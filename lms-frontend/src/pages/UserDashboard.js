import React, { useEffect, useState } from 'react';
import api from '../api/axios';

function UserDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get('/users/me')
      .then(res => setUser(res.data.user))
      .catch(err => {
        alert('Please login or token expired');
        window.location.href = '/login';
      });
  }, []);

  if (!user) return <div style={{ padding: 30 }}>Loading...</div>;

  return (
    <div style={{ padding: 30 }}>
      <h2>Welcome, {user.name || user.email}</h2>
      <h3>Your Courses</h3>
      <ul>
        {user.courses && user.courses.length ? user.courses.map(c => (
          <li key={c._id}>{c.title} — {c.description}</li>
        )) : <li>No courses assigned</li>}
      </ul>
    </div>
  );
}

export default UserDashboard;
