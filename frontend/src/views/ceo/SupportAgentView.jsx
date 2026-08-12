import React, { useState } from 'react';
import { Headphones, CheckCircle2, AlertTriangle, Eye, Send, Sparkles, X } from 'lucide-react';
import AgentChat from '../../components/AgentChat';
import { sendSupportMessageApi } from '../../api/agents';

const SupportAgentView = () => {
  const [activeTab, setActiveTab] = useState('tickets');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [aiResponse, setAiResponse] = useState('');

  const tickets = [
    { id: '1042', customer: 'Ahmed Khan', subject: 'Unable to access account', priority: 'Critical', status: 'Waiting Approval', category: 'Authentication', created: '1h ago' },
    { id: '1043', customer: 'Sarah Jenkins', subject: 'Order #ORD-789 Delivery status query', priority: 'Low', status: 'Resolved', category: 'Order Inquiry', created: '2h ago' },
    { id: '1044', customer: 'Michael Brown', subject: 'Billing refund request for annual plan', priority: 'High', status: 'Processing', category: 'Billing', created: '3h ago' },
  ];

  const handleOpenTicket = (ticket) => {
    setSelectedTicket(ticket);
    setAiResponse(`Hi ${ticket.customer},\n\nI've checked your account regarding "${ticket.subject}". A secure password reset link has been dispatched to your registered email address.\n\nPlease let us know if you need further assistance!\n\nBest regards,\nCustomer Support Team`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
            <Headphones size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>AI Customer Support Desk</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Ticket resolution, RAG troubleshooting, and automated escalation management</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', background: 'var(--input-bg)', padding: '4px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <button onClick={() => setActiveTab('tickets')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'tickets' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'tickets' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Ticket Console</button>
          <button onClick={() => setActiveTab('chat')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'chat' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'chat' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Support AI Chat</button>
        </div>
      </div>

      {activeTab === 'tickets' && (
        <div className="ref-card" style={{ padding: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                <th style={{ padding: '0.6rem' }}>Ticket ID</th>
                <th style={{ padding: '0.6rem' }}>Customer</th>
                <th style={{ padding: '0.6rem' }}>Subject</th>
                <th style={{ padding: '0.6rem' }}>Priority</th>
                <th style={{ padding: '0.6rem' }}>Status</th>
                <th style={{ padding: '0.6rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.75rem 0.6rem', fontWeight: 700, color: 'var(--text-main)' }}>#{t.id}</td>
                  <td style={{ padding: '0.75rem 0.6rem', color: 'var(--text-main)', fontWeight: 600 }}>{t.customer}</td>
                  <td style={{ padding: '0.75rem 0.6rem', color: 'var(--text-muted)' }}>{t.subject}</td>
                  <td style={{ padding: '0.75rem 0.6rem' }}>
                    <span className={`ref-pill ${t.priority === 'Critical' ? 'badge-red' : 'badge-yellow'}`} style={{ fontSize: '0.68rem' }}>{t.priority}</span>
                  </td>
                  <td style={{ padding: '0.75rem 0.6rem' }}>
                    <span className={`ref-pill ${t.status === 'Resolved' ? 'badge-green' : 'badge-blue'}`} style={{ fontSize: '0.68rem' }}>{t.status}</span>
                  </td>
                  <td style={{ padding: '0.75rem 0.6rem', textAlign: 'right' }}>
                    <button onClick={() => handleOpenTicket(t)} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }}>
                      <Eye size={14} /> Open Ticket
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Ticket Detail Drawer matching PRD section 23 */}
      {selectedTicket && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="ref-card" style={{ width: '100%', maxWidth: '560px', padding: '1.75rem', position: 'relative' }}>
            <button onClick={() => setSelectedTicket(null)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={20} />
            </button>

            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              Ticket #{selectedTicket.id} — {selectedTicket.subject}
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Customer: {selectedTicket.customer} • Priority: {selectedTicket.priority}
            </p>

            <div style={{ background: 'var(--input-bg)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-accent)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Sparkles size={14} /> AI Suggested Response (Grounded in RAG):
              </div>
              <textarea
                className="ref-input"
                rows={5}
                style={{ width: '100%', resize: 'none', fontSize: '0.85rem' }}
                value={aiResponse}
                onChange={(e) => setAiResponse(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
              <button onClick={() => alert('Ticket escalated to CEO Approval Center!')} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.8rem' }}>
                Escalate to CEO
              </button>
              <button onClick={() => { alert('Response sent to customer!'); setSelectedTicket(null); }} className="ref-btn" style={{ fontSize: '0.8rem' }}>
                Send Response
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'chat' && (
        <div style={{ height: '540px' }}>
          <AgentChat
            title="Support AI Agent"
            subtitle="Order tracking, password reset, and customer ticket resolution"
            icon={Headphones}
            badge="Support Agent"
            sampleQuestions={[
              'Reset password for farrukh@ai.com',
              'Check status of Order #12345',
              'What is our customer refund policy?'
            ]}
            onSendMessage={(msg) => sendSupportMessageApi(msg)}
          />
        </div>
      )}
    </div>
  );
};

export default SupportAgentView;
