import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const GlobalCommandModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAskAI = (promptText = query) => {
    const text = promptText.trim();
    if (!text) return;

    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      let aiResult = '';
      const lower = text.toLowerCase();

      if (lower.includes('summary') || lower.includes('accomplish') || lower.includes('today')) {
        aiResult = `### ✨ Today's AI Workforce Executive Summary

* **HR Agent**: Processed 12 employee inquiries. 1 leave request awaiting CEO approval.
* **Sales Agent**: Processed 24 incoming lead emails; qualified 8 high-value leads; added **$48,000** to the active pipeline.
* **Marketing Agent**: Generated 3 LinkedIn release campaigns (+34% estimated open rate).
* **Support Agent**: Resolved 84 customer tickets today (avg resolution time 4.2 mins); 1 critical escalation.`;
      } else if (lower.includes('leave') || lower.includes('approval')) {
        aiResult = `### 📋 HR Leave & Approvals Status

* **Pending Approvals**: 1 Leave request from **Ahmed Khan** (3 days Annual Leave, Aug 15 - Aug 18).
* **Recommendation**: Safe to approve. Leave balance is sufficient (12 days remaining) and team coverage is adequate.`;
      } else if (lower.includes('sales') || lower.includes('lead') || lower.includes('pipeline')) {
        aiResult = `### 📈 Sales Workforce Update

* **New Lead**: ABC Corp ($24,500 enterprise deal).
* **Current Pipeline**: $198,500 across 14 opportunities.
* **Pending Proposal**: Executive approval requested for ABC Corp discount contract.`;
      } else if (lower.includes('ticket') || lower.includes('support')) {
        aiResult = `### 🎧 Customer Support Health

* **Open Tickets**: 6 Active.
* **Resolved Today**: 84 Tickets.
* **Average Response Time**: 3.5 minutes.
* **Escalations**: 1 Password Reset ticket requiring security override.`;
      } else {
        aiResult = `### ✨ AI Workforce Response

I have analyzed your request: **"${text}"**. 

The AI Digital Workforce is operational. All tasks are being logged in real-time across HR, Sales, Marketing, and Support agents.`;
      }

      setResponse(aiResult);
      setLoading(false);
    }, 700);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '6rem',
      zIndex: 2000,
    }}>
      <div className="ref-card" style={{ width: '100%', maxWidth: '640px', padding: '1.75rem', position: 'relative' }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'var(--primary-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF' }}>
            <Sparkles size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)' }}>Global AI Workforce Command Center</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ask your AI digital employees anything across HR, Sales, Marketing, and Support</p>
          </div>
        </div>

        {/* Input Bar */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <input
            type="text"
            className="ref-input"
            style={{ flex: 1 }}
            placeholder="What would you like to know or do? (e.g. Show me today's business summary)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
          />
          <button onClick={() => handleAskAI()} disabled={loading || !query.trim()} className="ref-btn">
            <Send size={16} /> Ask AI
          </button>
        </div>

        {/* Sample Suggestions */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
          {[
            "Show me today's business summary",
            "Are there any HR requests waiting for approval?",
            "How many support tickets are open?",
            "Show sales performance"
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => { setQuery(prompt); handleAskAI(prompt); }}
              className="ref-btn ref-btn-secondary"
              style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem', borderRadius: '16px' }}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Output Area */}
        {loading && (
          <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <div style={{ width: '20px', height: '20px', border: '2px solid var(--border-color)', borderTopColor: 'var(--primary-accent)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 0.5rem auto' }} />
            Routing request to digital employees...
          </div>
        )}

        {response && (
          <div className="ref-card" style={{ padding: '1.25rem', background: 'var(--input-bg)', maxHeight: '280px', overflowY: 'auto' }}>
            <ReactMarkdown>{response}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalCommandModal;
