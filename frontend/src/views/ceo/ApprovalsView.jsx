import React, { useState } from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { ShieldCheck, Check, X, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';

const ApprovalsView = () => {
  const { approvals, approveAction, rejectAction } = useAppStore();
  const [filter, setFilter] = useState('All');

  const filteredApprovals = approvals.filter((item) => {
    if (filter === 'Pending') return item.status === 'pending';
    if (filter === 'Approved') return item.status === 'approved';
    if (filter === 'Rejected') return item.status === 'rejected';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
            CEO Approval Center
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Human-in-the-loop executive control for sensitive AI employee decisions
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '0.4rem', background: 'var(--input-bg)', padding: '4px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: '12px',
                border: 'none',
                background: filter === tab ? 'var(--bg-card)' : 'transparent',
                color: filter === tab ? 'var(--text-main)' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.78rem',
                cursor: 'pointer',
                boxShadow: filter === tab ? 'var(--shadow-card)' : 'none',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        {filteredApprovals.length > 0 ? (
          filteredApprovals.map((item) => {
            const isPending = item.status === 'pending';
            const isApproved = item.status === 'approved';

            return (
              <div key={item.id} className="ref-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className="ref-pill" style={{ color: item.agentColor, borderColor: item.agentColor, fontSize: '0.75rem' }}>
                      {item.agent}
                    </span>
                    <span className="ref-pill badge-blue" style={{ fontSize: '0.72rem' }}>
                      {item.risk}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>{item.createdAt}</span>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  {item.actionTitle} {item.amount && <span style={{ color: 'var(--emerald-accent)', marginLeft: '0.35rem' }}>({item.amount})</span>}
                </h3>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
                  {item.context}
                </p>

                {/* AI Recommendation Box */}
                <div style={{ background: 'var(--input-bg)', padding: '0.9rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-accent)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Info size={14} /> AI Recommendation & Safety Audit:
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-main)', lineHeight: 1.4 }}>
                    {item.recommendation}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                  <div>
                    Status: <span className={`ref-pill ${isApproved ? 'badge-green' : isPending ? 'badge-yellow' : 'badge-red'}`} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem' }}>
                      {item.status === 'pending' ? 'Waiting CEO Approval' : item.status}
                    </span>
                  </div>

                  {isPending && (
                    <div style={{ display: 'flex', gap: '0.65rem' }}>
                      <button onClick={() => rejectAction(item.id)} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.82rem', padding: '0.45rem 1rem' }}>
                        <X size={16} /> Reject
                      </button>
                      <button onClick={() => approveAction(item.id)} className="ref-btn" style={{ fontSize: '0.82rem', padding: '0.45rem 1.1rem', background: 'var(--emerald-accent)' }}>
                        <Check size={16} /> Approve Action
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="ref-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <CheckCircle2 size={32} color="var(--emerald-accent)" style={{ margin: '0 auto 0.75rem auto' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>No Approvals Found</h3>
            <p style={{ fontSize: '0.84rem', marginTop: '0.25rem' }}>No pending or filtered approvals match your selection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApprovalsView;
