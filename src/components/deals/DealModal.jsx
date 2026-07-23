import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { DEAL_STATUSES } from '../../utils/constants';

export const DealModal = ({ isOpen, onClose, onSave, deal, loading }) => {
  const [formData, setFormData] = useState({
    dealName: '',
    customer: '',
    value: 10000,
    closingDate: '',
    salesExec: '',
    status: 'Open',
    probability: 50
  });

  useEffect(() => {
    if (deal) {
      setFormData(deal);
    } else {
      setFormData({
        dealName: '',
        customer: '',
        value: 10000,
        closingDate: '',
        salesExec: '',
        status: 'Open',
        probability: 50
      });
    }
  }, [deal, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'value' || name === 'probability' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={deal ? 'Update Deal' : 'Create Deal'}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Deal Name *</label>
          <input className="form-control" name="dealName" required value={formData.dealName} onChange={handleChange} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Customer *</label>
            <input className="form-control" name="customer" required value={formData.customer} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Sales Executive *</label>
            <input className="form-control" name="salesExec" required value={formData.salesExec} onChange={handleChange} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Value</label>
            <input type="number" className="form-control" name="value" value={formData.value} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Probability</label>
            <input type="number" min="0" max="100" className="form-control" name="probability" value={formData.probability} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-control" name="status" value={formData.status} onChange={handleChange}>
              {DEAL_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Closing Date</label>
          <input type="date" className="form-control" name="closingDate" value={formData.closingDate} onChange={handleChange} />
        </div>
        <div className="modal-footer" style={{ padding: 0, marginTop: '24px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : deal ? 'Update Deal' : 'Create Deal'}</button>
        </div>
      </form>
    </Modal>
  );
};
