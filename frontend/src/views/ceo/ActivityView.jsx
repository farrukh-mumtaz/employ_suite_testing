import React, { useState } from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { Activity, Eye, X } from 'lucide-react';

const ActivityView = () => {
  const { activityLogs } = useAppStore();
  const [selectedLog, setSelectedLog] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
          AI Activity Center Log
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Audit trail of digital employee executions, decisions, and system events
        </p>
      </div>

      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
              <th style={{ padding: '0.65rem' }}>Timestamp</th>
              <th style={{ padding: '0.65rem' }}>AI Agent</th>
              <th style={{ padding: '0.65rem' }}>Action Executed</th>
              <th style={{ padding: '0.65rem' }}>Status</th>
              <th style={{ padding: '0.65rem', textAlign: 'right' }}>Audit</th>
            </tr>
          </thead>
          <tbody>
            {activityLogs.map((log) => (
              <tr key={log.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem 0.65rem', color: 'var(--text-dim)', fontWeight: 600 }}>{log.timestamp}</td>
                <td style={{ padding: '0.75rem 0.65rem' }}>
                  <span className="ref-pill badge-blue" style={{ fontSize: '0.7rem' }}>{log.agent}</span>
                </td>
                <td style={{ padding: '0.75rem 0.65rem', fontWeight: 600, color: 'var(--text-main)' }}>{log.action}</td>
                <td style={{ padding: '0.75rem 0.65rem' }}>
                  <span className={`ref-pill ${log.status === 'Completed' ? 'badge-green' : 'badge-yellow'}`} style={{ fontSize: '0.7rem' }}>
                    {log.status}
                  </span>
                </td>
                <td style={{ padding: '0.75rem 0.65rem', textAlign: 'right' }}>
                  <button onClick={() => setSelectedLog(log)} className="ref-btn ref-btn-secondary" style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}>
                    <Eye size={14} /> Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Activity Detail Drawer/Modal matching PRD Section 9 */}
      {selectedLog && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="ref-card" style={{ width: '100%', maxWidth: '500px', padding: '1.75rem', position: 'relative' }}>
            <button onClick={() => setSelectedLog(null)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={20} />
            </button>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
              Activity Audit Summary #{selectedLog.id}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              <div><strong>Agent:</strong> {selectedLog.agent}</div>
              <div><strong>Timestamp:</strong> {selectedLog.timestamp}</div>
              <div><strong>Action Taken:</strong> {selectedLog.action}</div>
              <div><strong>Decision Summary:</strong> {selectedLog.details}</div>
              <div><strong>Sources Grounded:</strong> RAG Vector Database & Employee Policies</div>
              <div><strong>Execution Status:</strong> <span className="ref-pill badge-green">{selectedLog.status}</span></div>
            </div>
            <button onClick={() => setSelectedLog(null)} className="ref-btn" style={{ width: '100%' }}>Close Audit</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityView;
