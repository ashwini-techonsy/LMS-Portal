import React, { useState } from 'react';
import api from '../api/axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    try {
      const res = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role || 'user');
      window.location.href = '/dashboard';
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Register</h2>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /><br /><br />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br /><br />
      <input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" /><br /><br />
      <button onClick={submit}>Register</button>
    </div>
  );
}

export default Register;
