import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return (
    <div className="text-center">
      <h2>Welcome, {user.name || 'User'} 👋</h2>
      <p className="lead">Use the navigation to manage employees.</p>
      <div className="mt-4">
        <Link to="/employees" className="btn btn-primary mx-1 rounded">View Employees</Link>
        <Link to="/employees/add" className="btn btn-success mx-1 rounded">Add Employee</Link>
      </div>
    </div>
  );
}
