import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Filter, Pencil, Trash2, Download } from 'lucide-react';
import { dealService } from '../services/dealService';
import { DeleteConfirmModal } from '../components/common/DeleteConfirmModal';
import { EmptyState } from '../components/common/EmptyState';
import { Pagination } from '../components/common/Pagination';
import { formatCurrency } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCsv';
import { useToast } from '../hooks/useToast';
import { useOutletContext } from 'react-router-dom';
import { DealModal } from '../components/deals/DealModal';

const ITEMS_PER_PAGE = 6;

export const DealsPage = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const { globalSearch } = useOutletContext();
  const { addToast } = useToast();

  const loadDeals = async () => {
    setLoading(true);
    try {
      const data = await dealService.getAll();
      setDeals(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadDeals(); }, []);

  const filteredDeals = useMemo(() => {
    const query = `${globalSearch || ''} ${searchTerm}`.toLowerCase();
    return deals.filter((deal) => {
      const matchesSearch = !query || [deal.dealName, deal.customer, deal.salesExec].join(' ').toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'All' || deal.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [deals, globalSearch, searchTerm, statusFilter]);

  const paginatedDeals = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredDeals.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredDeals, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredDeals.length / ITEMS_PER_PAGE));
  useEffect(() => { setCurrentPage(1); }, [searchTerm, statusFilter, globalSearch]);

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (selectedDeal) {
        await dealService.update(selectedDeal.id, payload);
        addToast('Deal updated successfully.', 'success');
      } else {
        await dealService.create(payload);
        addToast('Deal created successfully.', 'success');
      }
      setIsModalOpen(false);
      setSelectedDeal(null);
      await loadDeals();
    } catch (error) {
      addToast(error.message || 'Unable to save deal.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setSubmitting(true);
    try {
      await dealService.delete(selectedDeal.id);
      addToast('Deal deleted.', 'success');
      setIsDeleteOpen(false);
      setSelectedDeal(null);
      await loadDeals();
    } catch (error) {
      addToast(error.message || 'Unable to delete deal.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Deal Pipeline</h2>
          <p style={{ color: 'var(--text-muted)' }}>Monitor and progress revenue opportunities.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => exportToCSV(deals, 'deals.csv')}><Download size={16} /> Export CSV</button>
          <button className="btn btn-primary" onClick={() => { setSelectedDeal(null); setIsModalOpen(true); }}><Plus size={16} /> Add Deal</button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '16px' }}>
          <div className="search-box" style={{ width: '280px', maxWidth: '100%' }}>
            <Search className="search-icon" size={18} />
            <input className="search-input" placeholder="Search deals" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <select className="form-control" style={{ width: '150px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Open">Open</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div>Loading deals…</div>
        ) : filteredDeals.length === 0 ? (
          <EmptyState title="No deals found" description="Create a deal to begin tracking pipeline opportunities." actionButton={<button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Create Deal</button>} />
        ) : (
          <>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Deal</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Value</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedDeals.map((deal) => (
                    <tr key={deal.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{deal.dealName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Close {deal.closingDate}</div>
                      </td>
                      <td>{deal.customer}</td>
                      <td><span className={`badge ${deal.status === 'Won' ? 'badge-success' : deal.status === 'Lost' ? 'badge-danger' : 'badge-warning'}`}>{deal.status}</span></td>
                      <td>{formatCurrency(deal.value)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedDeal(deal); setIsModalOpen(true); }}><Pencil size={14} /></button>
                          <button className="btn btn-danger btn-sm" onClick={() => { setSelectedDeal(deal); setIsDeleteOpen(true); }}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filteredDeals.length} itemsPerPage={ITEMS_PER_PAGE} />
          </>
        )}
      </div>

      <DealModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelectedDeal(null); }} onSave={handleSave} deal={selectedDeal} loading={submitting} />
      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false); setSelectedDeal(null); }} onConfirm={handleDelete} itemTitle={selectedDeal?.dealName || 'this deal'} loading={submitting} />
    </div>
  );
};
