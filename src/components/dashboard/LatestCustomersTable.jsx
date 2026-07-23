import React from 'react';
import { Link } from 'react-router-dom';
import { getStatusBadgeClass } from '../../utils/formatters';

export const LatestCustomersTable = ({ customers = [] }) => {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Latest Customers</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Recently onboarded client accounts</p>
        </div>
        <Link to="/customers" className="btn btn-secondary btn-sm">
          View All
        </Link>
      </div>

      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Company</th>
              <th>City</th>
              <th>Status</th>
              <th>Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {customers.slice(0, 5).map((cust) => (
              <tr key={cust.id}>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{cust.fullName}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cust.email}</div>
                </td>
                <td>{cust.company}</td>
                <td>{cust.city}</td>
                <td>
                  <span className={`badge ${getStatusBadgeClass(cust.status)}`}>
                    {cust.status}
                  </span>
                </td>
                <td>{cust.createdDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
