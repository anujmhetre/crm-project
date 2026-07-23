import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user?.role !== 'Admin' && user?.role !== requiredRole) {
    return (
      <div className="card" style={{ margin: '40px auto', maxWidth: '500px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--danger)', marginBottom: '12px' }}>Access Denied</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          You do not have administrative permissions to access this page.
        </p>
      </div>
    );
  }

  return children;
};
