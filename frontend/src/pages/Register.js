import React, { useState } from 'react';
import axios from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Registration error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-center mb-3">Register</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="form-control rounded" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="form-control rounded" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="form-control rounded" required />
              </div>
              <button className="btn btn-primary w-100 rounded" disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
            </form>
            <div className="mt-3 text-center">
              <small>Already have an account? <a href="/login">Login</a></small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
