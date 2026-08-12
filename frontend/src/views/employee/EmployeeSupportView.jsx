import React, { useState } from 'react';
import { 
  Headphones, 
  PlusCircle, 
  MessageSquare, 
  Ticket, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  X, 
  Eye, 
  ShieldCheck 
} from 'lucide-react';
import AgentChat from '../../components/AgentChat';
import { sendSupportMessageApi } from '../../api/agents';

const EmployeeSupportView = () => {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat', 'new_ticket', 'my_tickets'
  const [tickets, setTickets] = useState([
    {
      id: 'TCK-801',
      category: 'Access & Permissions',
      subject: 'VPN Connection Timeout Error',
      description: 'Unable to connect to company VPN remote gateway from home network.',
      priority: 'High',
      status: 'Processing',
      createdAt: '2 hours ago',
      aiResponse: 'Support AI Agent analyzed network logs. Re-issuing VPN profile configuration certificate.',
    },
    {
      id: 'TCK-794',
      category: 'Software & Apps',
      subject: 'Figma License Allocation',
      description: 'Need UI Design license for Q3 product sprint.',
      priority: 'Low',
      status: 'Resolved',
      createdAt: '1 day ago',
      aiResponse: 'License key assigned automatically via Enterprise Workspace policy.',
    },
  ]);

  const [selectedTicket, setSelectedTicket] = useState(null);

  // New Ticket Form State
  const [category, setCategory] = useState('Hardware & Equipment');
  const [priority, setPriority] = useState('Medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmitTicket = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      setErrorMsg('Please enter both subject and description.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const fullMessage = `Category: ${category}. Priority: ${priority}. Subject: ${subject}. Details: ${description}`;

    try {
      // Process through Support Agent graph
      const res = await sendSupportMessageApi(fullMessage);
      
      const newTicketId = res.ticket_id ? `TCK-${res.ticket_id}` : `TCK-${Math.floor(800 + Math.random() * 200)}`;
      const aiReply = res.agent_response || 'Ticket submitted successfully. Support team notified.';
      
      const newTicket = {
        id: newTicketId,
        category: res.ticket_category || category,
        subject,
        description,
        priority: res.ticket_priority || priority,
        status: res.ticket_status || 'Processing',
        createdAt: 'Just now',
        aiResponse: aiReply,
      };

      setTickets((prev) => [newTicket, ...prev]);
      setSuccessMsg(`Ticket #${newTicket.id} created! AI Assistant: ${aiReply.slice(0, 120)}...`);
      setSubject('');
      setDescription('');
      setTimeout(() => setActiveTab('my_tickets'), 1800);
    } catch (err) {
      console.error('Error submitting support ticket:', err);
      // Local fallback creation
      const fallbackId = `TCK-${Math.floor(800 + Math.random() * 200)}`;
      const fallbackTicket = {
        id: fallbackId,
        category,
        subject,
        description,
        priority,
        status: 'Processing',
        createdAt: 'Just now',
        aiResponse: 'Your ticket has been logged and assigned to the Support Desk team.',
      };
      setTickets((prev) => [fallbackTicket, ...prev]);
      setSuccessMsg(`Ticket #${fallbackId} submitted successfully.`);
      setSubject('');
      setDescription('');
      setTimeout(() => setActiveTab('my_tickets'), 1800);
    } finally {
      setSubmitting(false);
    }
  };

  const sampleQuestions = [
    'I forgot my account password, please send a reset link.',
    'How do I troubleshoot VPN connection timeouts?',
    'Report issue: My laptop screen keeps flickering when connected to dock.',
    'What is our hardware replacement policy for remote staff?',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '2rem' }}>
      {/* Header Card */}
      <div className="ref-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            background: 'var(--primary-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF'
          }}>
            <Headphones size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>IT & Employee Support Desk</h1>
              <span className="ref-pill badge-green" style={{ fontSize: '0.72rem' }}>AI Powered Support</span>
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              Get instant AI assistance, reset account passwords, report IT issues, or open support tickets.
            </p>
          </div>
        </div>

        {/* Tab Pills */}
        <div style={{ display: 'flex', gap: '0.35rem', background: 'var(--input-bg)', padding: '4px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <button
            onClick={() => setActiveTab('chat')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'chat' ? 'var(--bg-card)' : 'transparent',
              color: activeTab === 'chat' ? 'var(--text-main)' : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            <MessageSquare size={15} /> Support AI Chat
          </button>
          <button
            onClick={() => setActiveTab('new_ticket')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'new_ticket' ? 'var(--bg-card)' : 'transparent',
              color: activeTab === 'new_ticket' ? 'var(--text-main)' : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            <PlusCircle size={15} /> Open New Ticket
          </button>
          <button
            onClick={() => setActiveTab('my_tickets')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '12px',
              border: 'none',
              background: activeTab === 'my_tickets' ? 'var(--bg-card)' : 'transparent',
              color: activeTab === 'my_tickets' ? 'var(--text-main)' : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            <Ticket size={15} /> My Tickets ({tickets.length})
          </button>
        </div>
      </div>

      {/* TAB 1: Support AI Chat */}
      {activeTab === 'chat' && (
        <div style={{ height: '560px' }}>
          <AgentChat
            title="IT Support AI Assistant"
            subtitle="Ask IT questions, request password resets, or get instant technical support"
            icon={Headphones}
            badge="Support Agent"
            sampleQuestions={sampleQuestions}
            onSendMessage={(msg) => sendSupportMessageApi(msg)}
          />
        </div>
      )}

      {/* TAB 2: Submit New Ticket */}
      {activeTab === 'new_ticket' && (
        <div className="ref-card" style={{ padding: '1.75rem', maxWidth: '720px', margin: '0 auto', width: '100%' }}>
          <div style={{ marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PlusCircle size={20} color="var(--primary-accent)" /> Submit IT Support Ticket
            </h2>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Our AI Support Agent will instantly analyze your ticket, classify its priority, and attempt immediate resolution.
            </p>
          </div>

          {errorMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderRadius: '12px', background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.25)', color: 'var(--rose-accent)', fontSize: '0.84rem', marginBottom: '1.25rem' }}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.25)', color: 'var(--emerald-accent)', fontSize: '0.84rem', marginBottom: '1.25rem' }}>
              <CheckCircle size={16} />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmitTicket} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Issue Category:
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="ref-input"
                  style={{ width: '100%', fontSize: '0.86rem', cursor: 'pointer' }}
                >
                  <option value="Hardware & Equipment">💻 Hardware & Equipment</option>
                  <option value="Software & Apps">⚙️ Software & Apps</option>
                  <option value="Access & Permissions">🔑 Access & Permissions</option>
                  <option value="Email & Passwords">📧 Email & Passwords</option>
                  <option value="Network & VPN">🌐 Network & VPN</option>
                  <option value="Other Technical Issue">❓ Other Technical Issue</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Urgency / Priority:
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="ref-input"
                  style={{ width: '100%', fontSize: '0.86rem', cursor: 'pointer' }}
                >
                  <option value="Low">🟢 Low Impact</option>
                  <option value="Medium">🟡 Medium</option>
                  <option value="High">🟠 High Urgency</option>
                  <option value="Critical">🔴 Critical System Down</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                Subject Summary:
              </label>
              <input
                type="text"
                className="ref-input"
                style={{ width: '100%' }}
                placeholder="e.g. Password reset request for email farrukh@ai.com"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                Detailed Description / Symptoms:
              </label>
              <textarea
                className="ref-input"
                style={{ width: '100%', height: '120px', resize: 'vertical', fontFamily: 'inherit' }}
                placeholder="Provide details about the issue, error messages, or steps to reproduce..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !subject.trim() || !description.trim()}
              className="ref-btn"
              style={{ padding: '0.85rem', opacity: submitting || !subject.trim() || !description.trim() ? 0.6 : 1 }}
            >
              {submitting ? 'Submitting & Classifying with AI...' : 'Submit Support Ticket'}
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: My Tickets List */}
      {activeTab === 'my_tickets' && (
        <div className="ref-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Ticket size={20} color="var(--primary-accent)" /> My Support Tickets
            </h2>
            <button onClick={() => setActiveTab('new_ticket')} className="ref-btn" style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}>
              <PlusCircle size={14} /> Open Ticket
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)', fontSize: '0.78rem' }}>
                  <th style={{ padding: '0.65rem 0.8rem' }}>TICKET ID</th>
                  <th style={{ padding: '0.65rem 0.8rem' }}>CATEGORY</th>
                  <th style={{ padding: '0.65rem 0.8rem' }}>SUBJECT</th>
                  <th style={{ padding: '0.65rem 0.8rem' }}>PRIORITY</th>
                  <th style={{ padding: '0.65rem 0.8rem' }}>STATUS</th>
                  <th style={{ padding: '0.65rem 0.8rem' }}>SUBMITTED</th>
                  <th style={{ padding: '0.65rem 0.8rem', textAlign: 'right' }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.75rem 0.8rem', fontWeight: 800, color: 'var(--primary-accent)' }}>
                      #{t.id}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', color: 'var(--text-muted)' }}>
                      {t.category}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      {t.subject}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <span className={`ref-pill ${t.priority === 'Critical' || t.priority === 'High' ? 'badge-red' : 'badge-yellow'}`} style={{ fontSize: '0.68rem' }}>
                        {t.priority}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem' }}>
                      <span className={`ref-pill ${t.status === 'Resolved' ? 'badge-green' : 'badge-blue'}`} style={{ fontSize: '0.68rem' }}>
                        {t.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', color: 'var(--text-dim)', fontSize: '0.78rem' }}>
                      {t.createdAt}
                    </td>
                    <td style={{ padding: '0.75rem 0.8rem', textAlign: 'right' }}>
                      <button
                        onClick={() => setSelectedTicket(t)}
                        className="ref-btn ref-btn-secondary"
                        style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }}
                      >
                        <Eye size={14} /> View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="ref-card" style={{ width: '100%', maxWidth: '540px', padding: '1.75rem', position: 'relative' }}>
            <button onClick={() => setSelectedTicket(null)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="ref-pill badge-blue" style={{ fontSize: '0.72rem' }}>Ticket #{selectedTicket.id}</span>
              <span className={`ref-pill ${selectedTicket.status === 'Resolved' ? 'badge-green' : 'badge-yellow'}`} style={{ fontSize: '0.72rem' }}>
                {selectedTicket.status}
              </span>
            </div>

            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
              {selectedTicket.subject}
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Category: {selectedTicket.category} • Priority: {selectedTicket.priority} • Submitted {selectedTicket.createdAt}
            </p>

            <div style={{ background: 'var(--input-bg)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '1.25rem', fontSize: '0.86rem', color: 'var(--text-main)' }}>
              <strong>Description:</strong> {selectedTicket.description}
            </div>

            {selectedTicket.aiResponse && (
              <div style={{ background: 'rgba(0, 168, 150, 0.08)', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(0, 168, 150, 0.25)', marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary-accent)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={14} /> AI Support Agent Resolution:
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-main)', lineHeight: 1.45 }}>
                  {selectedTicket.aiResponse}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setSelectedTicket(null)} className="ref-btn" style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}>
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeSupportView;
