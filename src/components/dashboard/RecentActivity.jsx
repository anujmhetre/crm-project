import React from 'react';
import { UserCheck, Award, Calendar, UserPlus, Clock } from 'lucide-react';

export const RecentActivity = ({ activities = [] }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'lead': return <UserCheck size={16} className="text-emerald-500" />;
      case 'deal': return <Award size={16} className="text-indigo-500" />;
      case 'meeting': return <Calendar size={16} className="text-amber-500" />;
      default: return <UserPlus size={16} className="text-cyan-500" />;
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Recent Activities</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={12} /> Real-time stream
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {activities.map((act) => (
          <div key={act.id} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-light)',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                flexShrink: 0
              }}
            >
              {getActivityIcon(act.type)}
            </div>

            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                <strong>{act.user}</strong> {act.action} <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{act.target}</span>
              </p>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{act.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
