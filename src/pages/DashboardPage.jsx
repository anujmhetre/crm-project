import React, { useEffect, useMemo, useState } from 'react';
import { Users, UserPlus, Briefcase, TrendingUp, BarChart3, CircleDollarSign } from 'lucide-react';
import { customerService } from '../services/customerService';
import { leadService } from '../services/leadService';
import { dealService } from '../services/dealService';
import { StatCard } from '../components/common/StatCard';
import { LatestCustomersTable } from '../components/dashboard/LatestCustomersTable';
import { LeadConversionChart } from '../components/dashboard/LeadConversionChart';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { SalesOverviewChart } from '../components/dashboard/SalesOverviewChart';
import { restService } from '../services/api';
import { formatCurrency } from '../utils/formatters';

export const DashboardPage = () => {
  const [customers, setCustomers] = useState([]);
  const [leads, setLeads] = useState([]);
  const [deals, setDeals] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [customerData, leadData, dealData, activityData] = await Promise.all([
          customerService.getAll(),
          leadService.getAll(),
          dealService.getAll(),
          restService.getAll('activities')
        ]);
        setCustomers(customerData);
        setLeads(leadData);
        setDeals(dealData);
        setActivities(activityData);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const stats = useMemo(() => {
    const wonDeals = deals.filter((deal) => deal.status === 'Won');
    const totalValue = wonDeals.reduce((sum, deal) => sum + Number(deal.value || 0), 0);
    const activeCustomers = customers.filter((customer) => customer.status === 'Active').length;
    const qualifiedLeads = leads.filter((lead) => lead.status === 'Qualified' || lead.status === 'Proposal Sent' || lead.status === 'Won').length;

    return {
      totalValue,
      cards: [
        {
          title: 'Total Customers',
          value: customers.length,
          change: '+12%',
          isPositive: true,
          icon: Users,
          iconBg: 'rgba(99, 102, 241, 0.12)',
          iconColor: 'var(--primary)'
        },
        {
          title: 'Active Accounts',
          value: activeCustomers,
          change: '+8%',
          isPositive: true,
          icon: UserPlus,
          iconBg: 'rgba(16, 185, 129, 0.12)',
          iconColor: 'var(--success)'
        },
        {
          title: 'Open Deals',
          value: deals.length,
          change: '+5%',
          isPositive: true,
          icon: Briefcase,
          iconBg: 'rgba(245, 158, 11, 0.12)',
          iconColor: 'var(--warning)'
        },
        {
          title: 'Qualified Leads',
          value: qualifiedLeads,
          change: '+15%',
          isPositive: true,
          icon: BarChart3,
          iconBg: 'rgba(6, 182, 212, 0.12)',
          iconColor: 'var(--info)'
        }
      ]
    };
  }, [customers, deals, leads]);

  if (loading) {
    return <div className="page-wrapper">Loading dashboard…</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.7rem', marginBottom: '6px' }}>Sales Command Center</h2>
          <p style={{ color: 'var(--text-muted)' }}>Track customers, deals, and opportunities in one place.</p>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px' }}>
          <CircleDollarSign size={20} className="text-emerald-500" />
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Closed revenue</div>
            <div style={{ fontWeight: 700 }}>{formatCurrency(stats.totalValue)}</div>
          </div>
        </div>
      </div>

      <div className="grid-cols-2">
        {stats.cards.slice(0, 2).map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid-cols-2">
        <LatestCustomersTable customers={customers} />
        <RecentActivity activities={activities} />
      </div>
    </div>
  );
};
