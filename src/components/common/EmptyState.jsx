import React from 'react';
import { FolderOpen } from 'lucide-react';

export const EmptyState = ({ title = 'No records found', description = 'Get started by creating a new entry.', actionButton }) => {
  return (
    <div style={{ textAlign: 'center', padding: '48px 20px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-color)' }}>
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary-light)',
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          margin: '0 auto 16px'
        }}
      >
        <FolderOpen size={32} />
      </div>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '20px', maxWidth: '360px', margin: '0 auto 20px' }}>
        {description}
      </p>
      {actionButton}
    </div>
  );
};
