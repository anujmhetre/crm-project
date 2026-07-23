import React, { useState } from 'react';
import { Camera, Lock, Mail, Phone, UserCircle2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

export const ProfilePage = () => {
  const { user, updateUserProfile } = useAuth();
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', title: user?.title || '', company: user?.company || '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUserProfile(form);
      addToast('Profile updated successfully.', 'success');
    } catch (error) {
      addToast(error.message || 'Unable to update profile.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Profile Settings</h2>
        <p style={{ color: 'var(--text-muted)' }}>Keep your account details current and secure.</p>
      </div>
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <img src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'} alt="Profile" style={{ width: '140px', height: '140px', borderRadius: '50%', objectFit: 'cover' }} />
          <button className="btn btn-secondary"><Camera size={16} /> Upload photo</button>
          <div style={{ textAlign: 'center' }}>
            <h3>{user?.name}</h3>
            <p style={{ color: 'var(--text-muted)' }}>{user?.role}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <UserCircle2 size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="form-control" style={{ paddingLeft: '42px' }} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="form-control" style={{ paddingLeft: '42px' }} value={user?.email || ''} disabled />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <div style={{ position: 'relative' }}>
              <Phone size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="form-control" style={{ paddingLeft: '42px' }} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Job Title</label>
            <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Company</label>
            <input className="form-control" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>

          <div className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <Lock size={18} className="text-amber-500" />
              <h3 style={{ fontSize: '1rem' }}>Security</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '12px' }}>Use a strong password and review login updates regularly.</p>
            <button className="btn btn-secondary" type="button">Change Password</button>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
        </form>
      </div>
    </div>
  );
};
