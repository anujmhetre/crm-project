import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const leadDistributionData = [
  { name: 'New', value: 12, color: '#6366f1' },
  { name: 'Contacted', value: 18, color: '#06b6d4' },
  { name: 'Qualified', value: 15, color: '#f59e0b' },
  { name: 'Proposal Sent', value: 8, color: '#8b5cf6' },
  { name: 'Won', value: 24, color: '#10b981' },
  { name: 'Lost', value: 6, color: '#ef4444' }
];

export const LeadConversionChart = () => {
  return (
    <div className="card" style={{ height: '380px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Lead Status Pipeline</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Distribution of leads by stage</p>
      </div>

      <div style={{ flex: 1, width: '100%', minHeight: '260px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={leadDistributionData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {leadDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                borderRadius: '8px',
                color: 'var(--text-primary)'
              }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
