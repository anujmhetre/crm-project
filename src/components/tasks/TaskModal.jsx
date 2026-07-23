import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { TASK_PRIORITIES } from '../../utils/constants';

export const TaskModal = ({ isOpen, onClose, onSave, task, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    customer: '',
    assignedTo: '',
    dueDate: '',
    priority: 'High',
    completed: false,
    description: ''
  });

  useEffect(() => {
    if (task) {
      setFormData(task);
    } else {
      setFormData({
        title: '',
        customer: '',
        assignedTo: '',
        dueDate: '',
        priority: 'High',
        completed: false,
        description: ''
      });
    }
  }, [task, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? 'Update Task' : 'Create Task'}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Task Title *</label>
          <input className="form-control" name="title" required value={formData.title} onChange={handleChange} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Customer</label>
            <input className="form-control" name="customer" value={formData.customer} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Assigned To</label>
            <input className="form-control" name="assignedTo" value={formData.assignedTo} onChange={handleChange} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input type="date" className="form-control" name="dueDate" value={formData.dueDate} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-control" name="priority" value={formData.priority} onChange={handleChange}>
              {TASK_PRIORITIES.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ justifyContent: 'center' }}>
            <label className="form-label">Completed</label>
            <input type="checkbox" name="completed" checked={formData.completed} onChange={handleChange} style={{ width: '18px', height: '18px', marginTop: '6px' }} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="form-control" name="description" rows="3" value={formData.description} onChange={handleChange} />
        </div>
        <div className="modal-footer" style={{ padding: 0, marginTop: '24px' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}</button>
        </div>
      </form>
    </Modal>
  );
};
