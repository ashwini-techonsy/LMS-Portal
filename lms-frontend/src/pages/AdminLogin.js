import React, { useState } from 'react';
import api from '../api/axios';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    try {
      const res = await api.post('/admin/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role || 'admin');
      window.location.href = '/admin';
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Admin Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br /><br />
      <input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password"/><br /><br />
      <button onClick={submit}>Login</button>
    </div>
  );
}

export default AdminLogin;
