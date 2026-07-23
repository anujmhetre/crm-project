import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, CalendarDays, Clock3, Download } from 'lucide-react';
import { meetingService } from '../services/meetingService';
import { EmptyState } from '../components/common/EmptyState';
import { exportToCSV } from '../utils/exportCsv';
import { useToast } from '../hooks/useToast';
import { useOutletContext } from 'react-router-dom';

export const MeetingsPage = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { globalSearch } = useOutletContext();
  const { addToast } = useToast();

  const loadMeetings = async () => {
    setLoading(true);
    try {
      setMeetings(await meetingService.getAll());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadMeetings(); }, []);

  const filteredMeetings = useMemo(() => {
    const query = `${globalSearch || ''} ${searchTerm}`.toLowerCase();
    return meetings.filter((meeting) => !query || [meeting.title, meeting.customer, meeting.location].join(' ').toLowerCase().includes(query));
  }, [meetings, globalSearch, searchTerm]);

  const handleAddDemo = async () => {
    await meetingService.create({
      title: 'New Follow-Up Meeting',
      customer: 'Nexus CRM Demo',
      date: new Date().toISOString().split('T')[0],
      time: '03:00 PM',
      location: 'Teams',
      description: 'Follow-up discussion for the demo account.'
    });
    addToast('Meeting scheduled successfully.', 'success');
    await loadMeetings();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Meeting Calendar</h2>
          <p style={{ color: 'var(--text-muted)' }}>Plan and review upcoming client meetings.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => exportToCSV(meetings, 'meetings.csv')}><Download size={16} /> Export CSV</button>
          <button className="btn btn-primary" onClick={handleAddDemo}><Plus size={16} /> Schedule Meeting</button>
        </div>
      </div>

      <div className="card">
        <div className="search-box" style={{ width: '320px', maxWidth: '100%', marginBottom: '16px' }}>
          <Search className="search-icon" size={18} />
          <input className="search-input" placeholder="Search meetings" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>

        {loading ? (
          <div>Loading meetings…</div>
        ) : filteredMeetings.length === 0 ? (
          <EmptyState title="No meetings available" description="Schedule a meeting to keep the calendar up to date." actionButton={<button className="btn btn-primary" onClick={handleAddDemo}>Create Meeting</button>} />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {filteredMeetings.map((meeting) => (
              <div key={meeting.id} className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '1rem' }}>{meeting.title}</h3>
                  <span className="badge badge-primary">{meeting.time}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '10px' }}>{meeting.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px' }}><CalendarDays size={15} /> {meeting.date}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}><Clock3 size={15} /> {meeting.location}</div>
                <div style={{ marginTop: '10px', fontWeight: 600 }}>{meeting.customer}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
