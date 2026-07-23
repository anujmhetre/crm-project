import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({ title, value, change, isPositive, icon: Icon, iconBg, iconColor }) => {
  return (
    <div className="card stat-card">
      <div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '6px' }}>
          {title}
        </p>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>{value}</h3>
        {change && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
            {isPositive ? (
              <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                <TrendingUp size={14} /> {change}
              </span>
            ) : (
              <span style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                <TrendingDown size={14} /> {change}
              </span>
            )}
            <span style={{ color: 'var(--text-muted)' }}> vs last month</span>
          </div>
        )}
      </div>

      <div className="stat-icon-bg" style={{ backgroundColor: iconBg, color: iconColor }}>
        <Icon size={26} />
      </div>
    </div>
  );
};
