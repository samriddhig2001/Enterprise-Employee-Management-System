import React, { useState } from 'react';
import { login } from '../services/api';

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });

  const handleLogin = async () => {
    const res = await login(form);
    localStorage.setItem('token', res.data.token);
    window.location.href = '/dashboard';
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        placeholder="Username"
        onChange={e => setForm({ ...form, username: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
