import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Users, Briefcase, TrendingUp } from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { customerService } from '../services/customerService';
import { dealService } from '../services/dealService';
import { leadService } from '../services/leadService';
import { formatCurrency } from '../utils/formatters';

export const AnalyticsPage = () => {
  const [customers, setCustomers] = useState([]);
  const [deals, setDeals] = useState([]);
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [customerData, dealData, leadData] = await Promise.all([
        customerService.getAll(),
        dealService.getAll(),
        leadService.getAll()
      ]);
      setCustomers(customerData);
      setDeals(dealData);
      setLeads(leadData);
    };
    load();
  }, []);

  const stats = useMemo(() => {
    const won = deals.filter((deal) => deal.status === 'Won');
    const totalRevenue = won.reduce((sum, deal) => sum + Number(deal.value || 0), 0);
    return [
      { title: 'Revenue Closed', value: formatCurrency(totalRevenue), change: '+18%', isPositive: true, icon: TrendingUp, iconBg: 'rgba(16, 185, 129, 0.12)', iconColor: 'var(--success)' },
      { title: 'Customer Growth', value: customers.length, change: '+9%', isPositive: true, icon: Users, iconBg: 'rgba(99, 102, 241, 0.12)', iconColor: 'var(--primary)' },
      { title: 'Open Deals', value: deals.length, change: '+4%', isPositive: true, icon: Briefcase, iconBg: 'rgba(245, 158, 11, 0.12)', iconColor: 'var(--warning)' },
      { title: 'Lead Conversion', value: `${Math.round((won.length / Math.max(leads.length, 1)) * 100)}%`, change: '+7%', isPositive: true, icon: BarChart3, iconBg: 'rgba(6, 182, 212, 0.12)', iconColor: 'var(--info)' }
    ];
  }, [customers, deals, leads]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Reports & Analytics</h2>
        <p style={{ color: 'var(--text-muted)' }}>Review performance trends across your pipeline.</p>
      </div>

      <div className="grid-cols-4">
        {stats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '10px' }}>Overview</h3>
        <p style={{ color: 'var(--text-muted)' }}>This workspace includes customer, lead, deal, task, and meeting modules with search, filters, pagination, and export support.</p>
      </div>
    </div>
  );
};
