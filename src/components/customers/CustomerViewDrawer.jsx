import React from 'react';
import { Modal } from '../common/Modal';
import { getStatusBadgeClass, formatDate } from '../../utils/formatters';
import { Building2, Mail, Phone, MapPin, Calendar, FileText } from 'lucide-react';

export const CustomerViewDrawer = ({ isOpen, onClose, customer }) => {
  if (!customer) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Customer Account Details" maxWidth="600px">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justify: 'center',
              fontSize: '1.4rem',
              fontWeight: 700
            }}
          >
            {customer.fullName.charAt(0)}
          </div>

          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{customer.fullName}</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{customer.company}</span>
            <div style={{ marginTop: '6px' }}>
              <span className={`badge ${getStatusBadgeClass(customer.status)}`}>
                {customer.status}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Mail size={18} className="text-indigo-500" />
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Email Address</span>
              <strong>{customer.email}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Phone size={18} className="text-emerald-500" />
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Phone Number</span>
              <strong>{customer.phone}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <MapPin size={18} className="text-amber-500" />
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Location</span>
              <strong>{customer.address || 'N/A'}, {customer.city || 'N/A'}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Calendar size={18} className="text-cyan-500" />
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Account Created</span>
              <strong>{formatDate(customer.createdDate)}</strong>
            </div>
          </div>
        </div>

        <div style={{ padding: '16px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
            <FileText size={16} /> Account Notes
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {customer.notes || 'No custom notes recorded for this customer.'}
          </p>
        </div>

        <div className="modal-footer" style={{ padding: 0 }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Close Window
          </button>
        </div>
      </div>
    </Modal>
  );
};
