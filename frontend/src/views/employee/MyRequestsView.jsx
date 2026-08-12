import React, { useState } from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { CheckSquare, Calendar, Clock, XCircle, CheckCircle2, Eye, X } from 'lucide-react';

const MyRequestsView = () => {
  const { leaveRequests } = useAppStore();
  const [selectedReq, setSelectedReq] = useState(null);

  const myLeaves = leaveRequests.filter((r) => r.employeeId === 'EMP-402' || r.employeeName === 'Ahmed Khan');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)' }}>My Requests Status</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Track real-time status of your leave and HR self-service applications</p>
        </div>
      </div>

      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
              <th style={{ padding: '0.65rem' }}>Request ID</th>
              <th style={{ padding: '0.65rem' }}>Type</th>
              <th style={{ padding: '0.65rem' }}>Dates</th>
              <th style={{ padding: '0.65rem' }}>Submitted</th>
              <th style={{ padding: '0.65rem' }}>Status</th>
              <th style={{ padding: '0.65rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myLeaves.map((req) => {
              const isPending = req.status === 'pending';
              const isApproved = req.status === 'approved';

              return (
                <tr key={req.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.75rem 0.65rem', fontWeight: 700, color: 'var(--text-main)' }}>{req.id}</td>
                  <td style={{ padding: '0.75rem 0.65rem', color: 'var(--text-muted)' }}>{req.leaveType}</td>
                  <td style={{ padding: '0.75rem 0.65rem', color: 'var(--text-muted)' }}>{req.startDate} to {req.endDate} ({req.days}d)</td>
                  <td style={{ padding: '0.75rem 0.65rem', color: 'var(--text-dim)', fontSize: '0.78rem' }}>{req.submittedAt}</td>
                  <td style={{ padding: '0.75rem 0.65rem' }}>
                    <span className={`ref-pill ${isApproved ? 'badge-green' : isPending ? 'badge-yellow' : 'badge-red'}`} style={{ padding: '0.15rem 0.55rem', fontSize: '0.72rem' }}>
                      {isPending ? 'Pending Approval' : req.status}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 0.65rem', textAlign: 'right' }}>
                    <button
                      onClick={() => setSelectedReq(req)}
                      className="ref-btn ref-btn-secondary"
                      style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                    >
                      <Eye size={14} /> View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {selectedReq && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="ref-card" style={{ width: '100%', maxWidth: '440px', padding: '1.75rem', position: 'relative' }}>
            <button onClick={() => setSelectedReq(null)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
              Request Details #{selectedReq.id}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              <div><strong>Type:</strong> {selectedReq.leaveType}</div>
              <div><strong>Employee:</strong> {selectedReq.employeeName}</div>
              <div><strong>Duration:</strong> {selectedReq.startDate} to {selectedReq.endDate} ({selectedReq.days} Days)</div>
              <div><strong>Reason:</strong> {selectedReq.reason}</div>
              <div><strong>Submitted At:</strong> {selectedReq.submittedAt}</div>
              <div><strong>Status:</strong> <span className={`ref-pill ${selectedReq.status === 'approved' ? 'badge-green' : selectedReq.status === 'pending' ? 'badge-yellow' : 'badge-red'}`}>{selectedReq.status}</span></div>
            </div>
            <button onClick={() => setSelectedReq(null)} className="ref-btn" style={{ width: '100%' }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRequestsView;
