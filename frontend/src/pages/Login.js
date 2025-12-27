import React, { useState } from 'react';
import axios from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-center mb-3">Login</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="form-control rounded" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="form-control rounded" required />
              </div>
              <button className="btn btn-primary w-100 rounded" disabled={loading}>{loading ? 'Logging...' : 'Login'}</button>
            </form>
            <div className="mt-3 text-center">
              <small>No account? <a href="/register">Register</a></small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
