import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div className="card" style={{ textAlign: 'center', maxWidth: '460px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Page not found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>The page you are looking for does not exist.</p>
        <Link className="btn btn-primary" to="/dashboard">Back to dashboard</Link>
      </div>
    </div>
  );
};
