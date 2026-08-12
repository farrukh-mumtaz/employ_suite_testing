import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppStore } from '../../context/AppStoreContext';
import { Calendar, FileText, MessageSquare, Clock, User, Send, CheckCircle2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const EmployeeHomeView = ({ setActiveTab }) => {
  const { user } = useAuth();
  const { leaveRequests } = useAppStore();

  const [question, setQuestion] = useState('');
  const [hrAnswer, setHrAnswer] = useState(null);
  const [loading, setLoading] = useState(false);

  const myLeaves = leaveRequests.filter((r) => r.employeeId === 'EMP-402' || r.employeeName === 'Ahmed Khan');

  const handleAskHR = (queryText = question) => {
    const q = queryText.trim();
    if (!q) return;

    setLoading(true);
    setHrAnswer(null);

    setTimeout(() => {
      let ans = '';
      const lower = q.toLowerCase();
      if (lower.includes('leave') || lower.includes('vacation') || lower.includes('sick')) {
        ans = `### 📄 Annual Leave Policy Summary\n\nFull-time employees are entitled to **15 days paid annual leave** per calendar year. Leave applications should be submitted at least **3 days in advance** for manager and HR approval.\n\n**Sources:**\n* 📄 *Employee Handbook 2026 (Section 4.2)*\n* 📄 *Leave & Remote Policy*`;
      } else if (lower.includes('salary') || lower.includes('pay') || lower.includes('certificate')) {
        ans = `### 💳 Salary & Payroll Self-Service\n\nSalary certificates and payslips can be generated automatically in the **My Documents** section. Payroll processing occurs on the **28th of each month**.\n\n**Sources:**\n* 📄 *Payroll Guidelines 2026*`;
      } else {
        ans = `### 🤖 HR Assistant Answer\n\nRegarding **"${q}"**:\nOur company HR policies support flexible work, standard medical coverage, and professional development allowances up to $1,500/year.\n\n**Sources:**\n* 📄 *Company Policy Repository*`;
      }

      setHrAnswer(ans);
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Welcome Banner */}
      <div className="ref-card" style={{ padding: '1.75rem' }}>
        <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
          Hello {user?.name || 'Ahmed'} 👋
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Welcome to your Employee HR Self-Service Portal. How can I help you today?
        </p>

        {/* Ask HR Prompt Bar */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
          <input
            type="text"
            className="ref-input"
            style={{ flex: 1, fontSize: '0.9rem' }}
            placeholder="Ask HR AI a question about policies, leave, or benefits..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskHR()}
          />
          <button onClick={() => handleAskHR()} disabled={loading || !question.trim()} className="ref-btn">
            <Send size={16} /> Ask HR
          </button>
        </div>

        {loading && (
          <div style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            HR Agent searching policies...
          </div>
        )}

        {hrAnswer && (
          <div className="ref-card" style={{ padding: '1.25rem', marginTop: '1rem', background: 'var(--input-bg)' }}>
            <ReactMarkdown>{hrAnswer}</ReactMarkdown>
          </div>
        )}
      </div>

      {/* Quick Actions Grid matching PRD section 14 */}
      <div>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.85rem' }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
          <button
            onClick={() => setActiveTab('employee_leave')}
            className="ref-card ref-card-hover"
            style={{ padding: '1.25rem', border: 'none', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3B82F6' }}>
              <Calendar size={20} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>Request Leave</span>
          </button>

          <button
            onClick={() => setActiveTab('employee_requests')}
            className="ref-card ref-card-hover"
            style={{ padding: '1.25rem', border: 'none', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <Clock size={20} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>My Requests</span>
          </button>

          <button
            onClick={() => setActiveTab('employee_documents')}
            className="ref-card ref-card-hover"
            style={{ padding: '1.25rem', border: 'none', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F59E0B' }}>
              <FileText size={20} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>My Documents</span>
          </button>

          <button
            onClick={() => setActiveTab('hr_chat')}
            className="ref-card ref-card-hover"
            style={{ padding: '1.25rem', border: 'none', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'rgba(217, 70, 239, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D946EF' }}>
              <MessageSquare size={20} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>Ask HR AI</span>
          </button>

          <button
            onClick={() => setActiveTab('employee_profile')}
            className="ref-card ref-card-hover"
            style={{ padding: '1.25rem', border: 'none', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8B5CF6' }}>
              <User size={20} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>My Profile</span>
          </button>
        </div>
      </div>

      {/* Recent Leave Requests List */}
      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>My Recent Leave Applications</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
              <th style={{ padding: '0.6rem' }}>Type</th>
              <th style={{ padding: '0.6rem' }}>Dates</th>
              <th style={{ padding: '0.6rem' }}>Reason</th>
              <th style={{ padding: '0.6rem', textAlign: 'right' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {myLeaves.map((req) => (
              <tr key={req.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.65rem 0.6rem', fontWeight: 600, color: 'var(--text-main)' }}>{req.leaveType}</td>
                <td style={{ padding: '0.65rem 0.6rem', color: 'var(--text-muted)' }}>{req.startDate} to {req.endDate} ({req.days}d)</td>
                <td style={{ padding: '0.65rem 0.6rem', color: 'var(--text-muted)' }}>{req.reason}</td>
                <td style={{ padding: '0.65rem 0.6rem', textAlign: 'right' }}>
                  <span className={`ref-pill ${req.status === 'approved' ? 'badge-green' : req.status === 'pending' ? 'badge-yellow' : 'badge-red'}`} style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>
                    {req.status === 'pending' ? 'Pending Approval' : req.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeHomeView;
