import React, { useState } from 'react';
import { TrendingUp, Send, Sparkles, DollarSign, CheckCircle2 } from 'lucide-react';
import AgentChat from '../../components/AgentChat';
import { sendOrchestrateApi } from '../../api/agents';

const SalesAgentView = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [proposalTopic, setProposalTopic] = useState('ABC Corp Enterprise Plan ($24,500)');
  const [generatedProposal, setGeneratedProposal] = useState(null);
  const [generating, setGenerating] = useState(false);

  const pipeline = [
    { stage: 'New Lead', count: 14, value: '$45,000' },
    { stage: 'Qualified', count: 8, value: '$68,500' },
    { stage: 'Proposal Sent', count: 4, value: '$55,000' },
    { stage: 'Deal Won', count: 6, value: '$30,000' },
  ];

  const handleGenerateProposal = () => {
    setGenerating(true);
    setGeneratedProposal(null);
    setTimeout(() => {
      setGeneratedProposal(`# Enterprise Software License Agreement\n\n**Client:** ABC Corp  \n**Scope:** AI Employee Suite (250 Seats)  \n**Investment:** $24,500 / year (Includes 10% Executive Partner Discount)  \n\n### Key Deliverables:\n1. Dedicated LangGraph AI HR, Sales, Marketing, and Support Agent Deployment.\n2. Unlimited vector RAG document indexing.\n3. Human-in-the-loop executive approval dashboard.\n\n*Awaiting CEO Approval to dispatch contract.*`);
      setGenerating(false);
    }, 700);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3B82F6' }}>
            <TrendingUp size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>AI Sales Agent Studio</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Lead qualification, deal pipeline management, and automated proposal generation</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', background: 'var(--input-bg)', padding: '4px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <button onClick={() => setActiveTab('overview')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'overview' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'overview' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Overview & Pipeline</button>
          <button onClick={() => setActiveTab('proposal')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'proposal' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'proposal' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>AI Proposal Generator</button>
          <button onClick={() => setActiveTab('chat')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'chat' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'chat' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Sales AI Chat</button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Pipeline Visualizer matching PRD section 19 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.1rem' }}>
            {pipeline.map((p, i) => (
              <div key={i} className="ref-card" style={{ padding: '1.25rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)' }}>{p.stage.toUpperCase()}</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.2rem 0' }}>{p.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.count} active deals</div>
              </div>
            ))}
          </div>

          {/* Active Deals Table */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>Inbound Sales Opportunities</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                  <th style={{ padding: '0.6rem' }}>Company</th>
                  <th style={{ padding: '0.6rem' }}>Stage</th>
                  <th style={{ padding: '0.6rem' }}>Deal Size</th>
                  <th style={{ padding: '0.6rem', textAlign: 'right' }}>AI Status</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.75rem 0.6rem', fontWeight: 700, color: 'var(--text-main)' }}>ABC Corp</td>
                  <td style={{ padding: '0.75rem 0.6rem' }}><span className="ref-pill badge-yellow">Proposal Sent</span></td>
                  <td style={{ padding: '0.75rem 0.6rem', fontWeight: 700, color: 'var(--emerald-accent)' }}>$24,500</td>
                  <td style={{ padding: '0.75rem 0.6rem', textAlign: 'right' }}><span className="ref-pill badge-blue">Waiting CEO Approval</span></td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.75rem 0.6rem', fontWeight: 700, color: 'var(--text-main)' }}>TechFlow Logistics</td>
                  <td style={{ padding: '0.75rem 0.6rem' }}><span className="ref-pill badge-blue">Qualified</span></td>
                  <td style={{ padding: '0.75rem 0.6rem', fontWeight: 700, color: 'var(--emerald-accent)' }}>$18,000</td>
                  <td style={{ padding: '0.75rem 0.6rem', textAlign: 'right' }}><span className="ref-pill badge-green">AI Follow-up Sent</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'proposal' && (
        <div className="ref-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>AI Enterprise Proposal Studio</h3>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <input
              type="text"
              className="ref-input"
              style={{ flex: 1 }}
              value={proposalTopic}
              onChange={(e) => setProposalTopic(e.target.value)}
            />
            <button onClick={handleGenerateProposal} disabled={generating} className="ref-btn">
              <Sparkles size={16} /> {generating ? 'Drafting...' : 'Generate Proposal'}
            </button>
          </div>

          {generatedProposal && (
            <div className="ref-card" style={{ padding: '1.5rem', background: 'var(--input-bg)' }}>
              <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.9rem', color: 'var(--text-main)' }}>{generatedProposal}</pre>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
                <button onClick={() => alert('Proposal submitted to CEO Approval Center!')} className="ref-btn">Request CEO Approval</button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'chat' && (
        <div style={{ height: '540px' }}>
          <AgentChat
            title="Sales AI Agent"
            subtitle="Qualify leads, draft proposals, and analyze pricing models"
            icon={TrendingUp}
            badge="Sales Assistant"
            sampleQuestions={[
              'Show me all leads above $20,000',
              'Draft a follow-up email for ABC Corp',
              'Summarize sales pipeline conversion rate'
            ]}
            onSendMessage={(msg) => sendOrchestrateApi('sales', msg)}
          />
        </div>
      )}
    </div>
  );
};

export default SalesAgentView;
