import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Filter, Eye, Pencil, Trash2, Download } from 'lucide-react';
import { customerService } from '../services/customerService';
import { CustomerModal } from '../components/customers/CustomerModal';
import { CustomerViewDrawer } from '../components/customers/CustomerViewDrawer';
import { DeleteConfirmModal } from '../components/common/DeleteConfirmModal';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { formatDate, getStatusBadgeClass } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCsv';
import { useToast } from '../hooks/useToast';
import { useOutletContext } from 'react-router-dom';

const ITEMS_PER_PAGE = 6;

export const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const { globalSearch } = useOutletContext();
  const { addToast } = useToast();

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const data = await customerService.getAll();
      setCustomers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCustomers(); }, []);

  const filteredCustomers = useMemo(() => {
    const query = `${globalSearch || ''} ${searchTerm}`.toLowerCase();
    return customers.filter((customer) => {
      const matchesSearch = !query || [customer.fullName, customer.company, customer.email, customer.city].join(' ').toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'All' || customer.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [customers, globalSearch, searchTerm, statusFilter]);

  const paginatedCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCustomers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCustomers, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / ITEMS_PER_PAGE));

  useEffect(() => { setCurrentPage(1); }, [searchTerm, statusFilter, globalSearch]);

  const handleCreateOrUpdate = async (payload) => {
    setSubmitting(true);
    try {
      if (selectedCustomer) {
        await customerService.update(selectedCustomer.id, payload);
        addToast('Customer updated successfully.', 'success');
      } else {
        await customerService.create(payload);
        addToast('Customer created successfully.', 'success');
      }
      setIsModalOpen(false);
      setSelectedCustomer(null);
      await loadCustomers();
    } catch (error) {
      addToast(error.message || 'Unable to save customer.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setSubmitting(true);
    try {
      await customerService.delete(selectedCustomer.id);
      addToast('Customer deleted.', 'success');
      setIsDeleteOpen(false);
      setSelectedCustomer(null);
      await loadCustomers();
    } catch (error) {
      addToast(error.message || 'Unable to delete customer.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Customer Accounts</h2>
          <p style={{ color: 'var(--text-muted)' }}>Manage client relationships and account details.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => exportToCSV(customers, 'customers.csv')}>
            <Download size={16} /> Export CSV
          </button>
          <button className="btn btn-primary" onClick={() => { setSelectedCustomer(null); setIsModalOpen(true); }}>
            <Plus size={16} /> Add Customer
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '16px' }}>
          <div className="search-box" style={{ width: '280px', maxWidth: '100%' }}>
            <Search className="search-icon" size={18} />
            <input className="search-input" placeholder="Search customers" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <select className="form-control" style={{ width: '150px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div>Loading customers…</div>
        ) : filteredCustomers.length === 0 ? (
          <EmptyState title="No customers match your filters" description="Try a different keyword or create a new customer account." actionButton={<button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>Create Customer</button>} />
        ) : (
          <>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{customer.fullName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{customer.email}</div>
                      </td>
                      <td>{customer.company}</td>
                      <td><span className={`badge ${getStatusBadgeClass(customer.status)}`}>{customer.status}</span></td>
                      <td>{formatDate(customer.createdDate)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedCustomer(customer); setIsViewOpen(true); }}><Eye size={14} /></button>
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedCustomer(customer); setIsModalOpen(true); }}><Pencil size={14} /></button>
                          <button className="btn btn-danger btn-sm" onClick={() => { setSelectedCustomer(customer); setIsDeleteOpen(true); }}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filteredCustomers.length} itemsPerPage={ITEMS_PER_PAGE} />
          </>
        )}
      </div>

      <CustomerModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelectedCustomer(null); }} onSave={handleCreateOrUpdate} customer={selectedCustomer} loading={submitting} />
      <CustomerViewDrawer isOpen={isViewOpen} onClose={() => { setIsViewOpen(false); setSelectedCustomer(null); }} customer={selectedCustomer} />
      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false); setSelectedCustomer(null); }} onConfirm={handleDelete} itemTitle={selectedCustomer?.fullName || 'this customer'} loading={submitting} />
    </div>
  );
};
