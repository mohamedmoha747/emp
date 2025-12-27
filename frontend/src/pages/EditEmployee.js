import React, { useEffect, useState } from 'react';
import axios from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [employee, setEmployee] = useState({ name: '', email: '', position: '', salary: '' });

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`/employees/${id}`);
        setEmployee({
          name: res.data.name,
          email: res.data.email,
          position: res.data.position,
          salary: res.data.salary
        });
      } catch (err) {
        console.error(err);
        alert('Failed to fetch employee');
      }
    };
    fetchEmployee();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`/employees/${id}`, { ...employee, salary: Number(employee.salary) });
      navigate('/employees');
    } catch (err) {
      console.error(err);
      alert('Update failed');
    } finally {
      setLoading(false);
    }
  };

  const onChange = e => setEmployee(prev => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="mb-3">Edit Employee</h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="form-label">Name</label>
                <input name="name" value={employee.name} onChange={onChange} className="form-control rounded" required />
              </div>
              <div className="mb-2">
                <label className="form-label">Email</label>
                <input name="email" value={employee.email} onChange={onChange} type="email" className="form-control rounded" required />
              </div>
              <div className="mb-2">
                <label className="form-label">Position</label>
                <input name="position" value={employee.position} onChange={onChange} className="form-control rounded" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input name="salary" value={employee.salary} onChange={onChange} type="number" className="form-control rounded" required />
              </div>
              <button className="btn btn-primary rounded" disabled={loading}>{loading ? 'Updating...' : 'Update'}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
