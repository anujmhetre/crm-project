import React from 'react';

export const SkeletonLoader = ({ rows = 4, type = 'table' }) => {
  if (type === 'card') {
    return (
      <div className="card" style={{ animation: 'pulse 1.5s infinite ease-in-out' }}>
        <div style={{ height: '20px', width: '40%', backgroundColor: 'var(--border-color)', borderRadius: '4px', marginBottom: '12px' }} />
        <div style={{ height: '36px', width: '70%', backgroundColor: 'var(--border-color)', borderRadius: '4px' }} />
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          style={{
            height: '48px',
            backgroundColor: 'var(--border-color)',
            borderRadius: '8px',
            marginBottom: '10px',
            opacity: 0.6,
            animation: 'pulse 1.5s infinite ease-in-out'
          }}
        />
      ))}
    </div>
  );
};
