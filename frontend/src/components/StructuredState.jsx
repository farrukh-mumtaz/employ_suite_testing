import React from 'react';
import { CheckCircle2, Ticket, Package, CreditCard, UserPlus, Calendar } from 'lucide-react';

const StructuredState = ({ data }) => {
  if (!data) return null;

  if (data.workflow === 'onboarding' || data.onboarding_checklist) {
    return (
      <div className="ref-card" style={{ padding: '1rem', marginTop: '0.75rem', borderColor: 'var(--primary-accent)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <UserPlus size={18} color="var(--primary-accent)" />
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
            New Employee Onboarding Execution
          </h4>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.5rem', fontSize: '0.82rem', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
          <div><strong>Employee:</strong> {data.employee_name || 'N/A'}</div>
          <div><strong>Role:</strong> {data.employee_role || 'N/A'}</div>
          <div><strong>Start Date:</strong> {data.start_date || 'N/A'}</div>
        </div>
        {data.onboarding_checklist && (
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Automated Checklist:</div>
            <ul style={{ listStyle: 'none', paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {data.onboarding_checklist.map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-main)' }}>
                  <CheckCircle2 size={14} color="var(--emerald-accent)" /> {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  if (data.workflow === 'leave_request' || data.leave_decision) {
    const isApproved = data.leave_decision === 'approved';
    return (
      <div className="ref-card" style={{ padding: '1rem', marginTop: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} color={isApproved ? 'var(--emerald-accent)' : 'var(--amber-accent)'} />
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Leave Request Decision Evaluation
            </h4>
          </div>
          <span className={`ref-pill ${isApproved ? 'badge-green' : 'badge-yellow'}`}>
            {data.leave_decision || 'Pending Policy Check'}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <div><strong>Type:</strong> {data.leave_type || 'N/A'}</div>
          <div><strong>Start:</strong> {data.leave_start_date || 'N/A'}</div>
          <div><strong>End:</strong> {data.leave_end_date || 'N/A'}</div>
          <div style={{ gridColumn: '1 / -1' }}><strong>Reason:</strong> {data.leave_reason || 'N/A'}</div>
        </div>
      </div>
    );
  }

  if (data.ticket_id || data.workflow === 'ticket_intake') {
    return (
      <div className="ref-card" style={{ padding: '1rem', marginTop: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Ticket size={18} color="var(--primary-accent)" />
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>
              Support Ticket Logged #{data.ticket_id || 'AUTO-ID'}
            </h4>
          </div>
          <span className="ref-pill badge-blue">{data.ticket_status || 'open'}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <div><strong>Priority:</strong> {data.ticket_priority || 'normal'}</div>
          <div><strong>Category:</strong> {data.ticket_category || 'General Inquiry'}</div>
          <div><strong>Confidence:</strong> {data.ticket_category_confidence ? `${Math.round(data.ticket_category_confidence * 100)}%` : '90%'}</div>
        </div>

        {data.account_email && (
          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <strong>Password Reset Target:</strong> {data.account_email} {data.reset_link_sent && <span className="ref-pill badge-green" style={{ marginLeft: '0.35rem' }}>Link Dispatched</span>}
          </div>
        )}

        {data.order_id && (
          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
            <Package size={14} color="var(--primary-accent)" />
            <span>Order #{data.order_id} - Status: <strong style={{ color: 'var(--text-main)' }}>{data.order_status || 'In Transit'}</strong></span>
          </div>
        )}

        {data.refund_decision && (
          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
            <CreditCard size={14} color="var(--rose-accent)" />
            <span>Refund Decision: <strong style={{ color: data.refund_decision === 'approved' ? 'var(--emerald-accent)' : 'var(--rose-accent)' }}>{data.refund_decision}</strong> ({data.refund_reason})</span>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default StructuredState;
