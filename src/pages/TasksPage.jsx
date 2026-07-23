import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Filter, Pencil, Trash2, CheckCircle2, Download } from 'lucide-react';
import { taskService } from '../services/taskService';
import { DeleteConfirmModal } from '../components/common/DeleteConfirmModal';
import { EmptyState } from '../components/common/EmptyState';
import { Pagination } from '../components/common/Pagination';
import { exportToCSV } from '../utils/exportCsv';
import { useToast } from '../hooks/useToast';
import { useOutletContext } from 'react-router-dom';
import { TaskModal } from '../components/tasks/TaskModal';

const ITEMS_PER_PAGE = 6;

export const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const { globalSearch } = useOutletContext();
  const { addToast } = useToast();

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await taskService.getAll();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const filteredTasks = useMemo(() => {
    const query = `${globalSearch || ''} ${searchTerm}`.toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = !query || [task.title, task.customer, task.assignedTo].join(' ').toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'All' || (statusFilter === 'Completed' ? task.completed : !task.completed);
      return matchesSearch && matchesStatus;
    });
  }, [tasks, globalSearch, searchTerm, statusFilter]);

  const paginatedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTasks.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTasks, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / ITEMS_PER_PAGE));
  useEffect(() => { setCurrentPage(1); }, [searchTerm, statusFilter, globalSearch]);

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (selectedTask) {
        await taskService.update(selectedTask.id, payload);
        addToast('Task updated successfully.', 'success');
      } else {
        await taskService.create(payload);
        addToast('Task created successfully.', 'success');
      }
      setIsModalOpen(false);
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      addToast(error.message || 'Unable to save task.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleComplete = async (task) => {
    setSubmitting(true);
    try {
      await taskService.toggleComplete(task.id);
      addToast(task.completed ? 'Task marked as active.' : 'Task marked complete.', 'success');
      await loadTasks();
    } catch (error) {
      addToast(error.message || 'Unable to update task.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setSubmitting(true);
    try {
      await taskService.delete(selectedTask.id);
      addToast('Task deleted.', 'success');
      setIsDeleteOpen(false);
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      addToast(error.message || 'Unable to delete task.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Task Board</h2>
          <p style={{ color: 'var(--text-muted)' }}>Coordinate priorities, owners, and deadlines.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => exportToCSV(tasks, 'tasks.csv')}><Download size={16} /> Export CSV</button>
          <button className="btn btn-primary" onClick={() => { setSelectedTask(null); setIsModalOpen(true); }}><Plus size={16} /> Add Task</button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '16px' }}>
          <div className="search-box" style={{ width: '280px', maxWidth: '100%' }}>
            <Search className="search-icon" size={18} />
            <input className="search-input" placeholder="Search tasks" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <select className="form-control" style={{ width: '140px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Tasks</option>
              <option value="Open">Open</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div>Loading tasks…</div>
        ) : filteredTasks.length === 0 ? (
          <EmptyState title="No tasks found" description="Working sessions will appear here as tasks are created." />
        ) : (
          <>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Owner</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedTasks.map((task) => (
                    <tr key={task.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{task.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{task.customer}</div>
                      </td>
                      <td>{task.assignedTo}</td>
                      <td><span className={`badge ${task.completed ? 'badge-success' : 'badge-warning'}`}>{task.completed ? 'Completed' : 'Open'}</span></td>
                      <td>{task.dueDate}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedTask(task); setIsModalOpen(true); }}><Pencil size={14} /></button>
                          <button className="btn btn-secondary btn-sm" onClick={() => handleToggleComplete(task)}><CheckCircle2 size={14} /></button>
                          <button className="btn btn-danger btn-sm" onClick={() => { setSelectedTask(task); setIsDeleteOpen(true); }}><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filteredTasks.length} itemsPerPage={ITEMS_PER_PAGE} />
          </>
        )}
      </div>

      <TaskModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelectedTask(null); }} onSave={handleSave} task={selectedTask} loading={submitting} />
      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => { setIsDeleteOpen(false); setSelectedTask(null); }} onConfirm={handleDelete} itemTitle={selectedTask?.title || 'this task'} loading={submitting} />
    </div>
  );
};
