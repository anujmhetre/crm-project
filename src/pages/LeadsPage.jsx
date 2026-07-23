import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Filter, Pencil, Trash2, UserCheck, Download } from 'lucide-react';
import { leadService } from '../services/leadService';
import { LeadModal } from '../components/leads/LeadModal';
import { DeleteConfirmModal } from '../components/common/DeleteConfirmModal';
import { EmptyState } from '../components/common/EmptyState';
import { Pagination } from '../components/common/Pagination';
import { formatCurrency, getStatusBadgeClass } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCsv';
import { useToast } from '../hooks/useToast';
import { useOutletContext } from 'react-router-dom';

const ITEMS_PER_PAGE = 6;

export const LeadsPage = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const { globalSearch } = useOutletContext();
  const { addToast } = useToast();

  const loadLeads = async () => {
    setLoading(true);
    try {
      const data = await leadService.getAll();
      setLeads(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadLeads(); }, []);

  const filteredLeads = useMemo(() => {
    const query = `${globalSearch || ''} ${searchTerm}`.toLowerCase();
    return leads.filter((lead) => {
      const matchesSearch = !query || [lead.fullName, lead.company, lead.email, lead.status].join(' ').toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [leads, globalSearch, searchTerm, statusFilter]);

  const paginatedLeads = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredLeads.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredLeads, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / ITEMS_PER_PAGE));
  useEffect(() => { setCurrentPage(1); }, [searchTerm, statusFilter, globalSearch]);

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (selectedLead) {
        await leadService.update(selectedLead.id, payload);
        addToast('Lead updated successfully.', 'success');
      } else {
        await leadService.create(payload);
        addToast('Lead created successfully.', 'success');
      }
      setIsModalOpen(false);
      setSelectedLead(null);
      await loadLeads();
    } catch (error) {
      addToast(error.message || 'Unable to save lead.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setSubmitting(true);
    try {
      await leadService.delete(selectedLead.id);
      addToast('Lead deleted.', 'success');
      setIsDeleteOpen(false);
      setSelectedLead(null);
      await loadLeads();
    } catch (error) {
      addToast(error.message || 'Unable to delete lead.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConvert = async (lead) => {
    setSubmitting(true);
    try {
      await leadService.convertToCustomer(lead.id, { convertedBy: 'Sales Team' });
      addToast(`Converted ${lead.fullName} to a customer.`, 'success');
      await loadLeads();
    } catch (error) {
      addToast(error.message || 'Unable to convert lead.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Lead Pipeline</h2>
          <p style={{ color: 'var(--text-muted)' }}>Track prospects from first contact to conversion.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => exportToCSV(leads, 'leads.csv')}><Download size={16} /> Export CSV</button>
          <button className="btn btn-primary" onClick={() => { setSelectedLead(null); setIsModalOpen(true); }}><Plus size={16} /> Add Lead</button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '16px' }}>
          <div className="search-box" style={{ width: '280px', maxWidth: '100%' }}>
            <Search className="search-icon" size={18} />
            <input className="search-input" placeholder="Search leads" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <select className="form-control" style={{ width: '160px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div>Loading leads…</div>
        ) : filteredLeads.length === 0 ? (
          <EmptyState title="No leads found" description="Create a new lead to start tracking sales opportunities." actionButton={<button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Create Lead</button>} />
        ) : (
          <>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Lead</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Value</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{lead.fullName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lead.email}</div>
                      </td>
                      <td>{lead.company}</td>
                      <td><span className={`badge ${getStatusBadgeClass(lead.status)}`}>{lead.status}</span></td>
                      <td>{formatCurrency(lead.value)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedLead(lead); setIsModalOpen(true); }}><Pencil size={14} /></button>
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedLead(lead); setIsDeleteOpen(true); }}><Trash2 size={14} /></button>
                          {lead.status !== 'Won' && <button className="btn btn-primary btn-sm" onClick={() => handleConvert(lead)} disabled={submitting}><UserCheck size={14} /></button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filteredLeads.length} itemsPerPage={ITEMS_PER_PAGE} />
          </>
        )}
      </div>

      <LeadModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelectedLead(null); }} onSave={handleSave} lead={selectedLead} loading={submitting} />
      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false); setSelectedLead(null); }} onConfirm={handleDelete} itemTitle={selectedLead?.fullName || 'this lead'} loading={submitting} />
    </div>
  );
};
