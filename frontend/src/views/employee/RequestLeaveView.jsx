import React, { useState } from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

const RequestLeaveView = ({ setActiveTab }) => {
  const { submitLeaveRequest } = useAppStore();

  const [leaveType, setLeaveType] = useState('Annual Leave');
  const [startDate, setStartDate] = useState('2026-08-15');
  const [endDate, setEndDate] = useState('2026-08-18');
  const [reason, setReason] = useState('Family vacation and rest');
  const [submitted, setSubmitted] = useState(false);

  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diffTime = Math.abs(e - s);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays > 0 ? diffDays : 1;
  };

  const daysCount = calculateDays();

  const handleSubmit = (e) => {
    e.preventDefault();
    submitLeaveRequest({
      leaveType,
      startDate,
      endDate,
      days: daysCount,
      reason,
    });
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3B82F6' }}>
            <Calendar size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)' }}>Request Leave</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Submit a formal leave request for HR AI & Executive review</p>
          </div>
        </div>

        {/* Leave Balance Header Widget */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', background: 'var(--input-bg)', padding: '1rem', borderRadius: '14px', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Available Balance</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10B981' }}>15 Days</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Requested Duration</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#3B82F6' }}>{daysCount} {daysCount === 1 ? 'Day' : 'Days'}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Policy Check</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10B981', marginTop: '0.2rem' }}>✓ Auto Verified</div>
          </div>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981', margin: '0 auto 1rem auto' }}>
              <CheckCircle2 size={28} />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
              Request Submitted Successfully!
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Status: <span className="ref-pill badge-yellow">Pending Approval</span>
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
              Your request has been routed to the HR Agent & CEO Approval Center for final sign-off.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <button onClick={() => setSubmitted(false)} className="ref-btn ref-btn-secondary">
                Submit Another Request
              </button>
              <button onClick={() => setActiveTab('employee_requests')} className="ref-btn">
                View My Requests
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>Leave Type</label>
              <select
                className="ref-input"
                style={{ width: '100%', cursor: 'pointer' }}
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
              >
                <option value="Annual Leave">Annual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Parental Leave">Parental Leave</option>
                <option value="Unpaid Leave">Unpaid Leave</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>Start Date</label>
                <input
                  type="date"
                  required
                  className="ref-input"
                  style={{ width: '100%' }}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>End Date</label>
                <input
                  type="date"
                  required
                  className="ref-input"
                  style={{ width: '100%' }}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>Reason for Request</label>
              <textarea
                required
                rows={3}
                className="ref-input"
                style={{ width: '100%', resize: 'none' }}
                placeholder="Explain the purpose of your leave..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>

            <button type="submit" className="ref-btn" style={{ padding: '0.85rem', fontSize: '0.92rem', marginTop: '0.5rem' }}>
              Submit Request for Approval
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RequestLeaveView;
