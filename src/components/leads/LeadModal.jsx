import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { LEAD_STATUSES } from '../../utils/constants';

export const LeadModal = ({ isOpen, onClose, onSave, lead, loading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    status: 'New',
    source: 'Website Form',
    value: 10000,
    notes: ''
  });

  useEffect(() => {
    if (lead) {
      setFormData(lead);
    } else {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        status: 'New',
        source: 'Website Form',
        value: 10000,
        notes: ''
      });
    }
  }, [lead, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'value' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={lead ? 'Update Lead Opportunity' : 'Add New Sales Lead'}
    >
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Contact Name *</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. David Miller"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              className="form-control"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="david@techflow.io"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input
              type="text"
              name="phone"
              className="form-control"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 222-3344"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Company Name *</label>
            <input
              type="text"
              name="company"
              className="form-control"
              required
              value={formData.company}
              onChange={handleChange}
              placeholder="TechFlow Systems"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Lead Status</label>
            <select
              name="status"
              className="form-control"
              value={formData.status}
              onChange={handleChange}
            >
              {LEAD_STATUSES.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Lead Source</label>
            <input
              type="text"
              name="source"
              className="form-control"
              value={formData.source}
              onChange={handleChange}
              placeholder="Referral / LinkedIn / Web"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Est. Deal Value ($)</label>
            <input
              type="number"
              name="value"
              className="form-control"
              min="0"
              value={formData.value}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Lead Notes</label>
          <textarea
            name="notes"
            className="form-control"
            rows="3"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Key discussion points, customer budget, timeline..."
          />
        </div>

        <div className="modal-footer" style={{ padding: 0, marginTop: '24px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : lead ? 'Update Lead' : 'Create Lead'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
