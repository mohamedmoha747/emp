import React, { useState } from 'react';
import axios from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AddEmployee() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [salary, setSalary] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/employees', { name, email, position, salary: Number(salary) });
      navigate('/employees');
    } catch (err) {
      console.error(err);
      alert('Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="mb-3">Add Employee</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="form-label">Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="form-control rounded" required />
              </div>
              <div className="mb-2">
                <label className="form-label">Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="form-control rounded" required />
              </div>
              <div className="mb-2">
                <label className="form-label">Position</label>
                <input value={position} onChange={e => setPosition(e.target.value)} className="form-control rounded" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input value={salary} onChange={e => setSalary(e.target.value)} type="number" className="form-control rounded" required />
              </div>
              <button className="btn btn-success rounded" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
