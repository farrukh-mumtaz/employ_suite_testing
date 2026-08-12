import React, { useState } from 'react';
import { Megaphone, Sparkles, Send, Copy, Edit3, CheckCircle2 } from 'lucide-react';
import AgentChat from '../../components/AgentChat';
import { sendOrchestrateApi } from '../../api/agents';

const MarketingAgentView = () => {
  const [activeTab, setActiveTab] = useState('studio');
  const [contentType, setContentType] = useState('LinkedIn Post');
  const [topic, setTopic] = useState('AI Employee Suite Product Launch');
  const [tone, setTone] = useState('Professional & Visionary');
  const [generatedContent, setGeneratedContent] = useState(null);
  const [generating, setGenerating] = useState(false);

  const handleGenerateContent = () => {
    setGenerating(true);
    setGeneratedContent(null);
    setTimeout(() => {
      setGeneratedContent(`🚀 Exciting News: The future of workforce automation is here!

Introducing the AI Employee Suite — an autonomous digital workforce platform designed to handle routine HR, Sales, Marketing, and Customer Support tasks seamlessly.

✨ Key Highlights:
• 24/7 AI HR Self-Service Portal for Employees
• Human-In-The-Loop Executive CEO Approval Center
• Vector RAG Policy Knowledge Base

How is your organization scaling digital employees this year? Comment below! 👇

#AIWorkforce #FutureOfWork #SaaS #Productivity`);
      setGenerating(false);
    }, 700);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(217, 70, 239, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D946EF' }}>
            <Megaphone size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>AI Marketing Content Studio</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Generate social copy, email campaigns, ad copy, and product releases</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.4rem', background: 'var(--input-bg)', padding: '4px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <button onClick={() => setActiveTab('studio')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'studio' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'studio' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Content Studio</button>
          <button onClick={() => setActiveTab('chat')} style={{ padding: '0.35rem 0.85rem', borderRadius: '12px', border: 'none', background: activeTab === 'chat' ? 'var(--bg-card)' : 'transparent', color: activeTab === 'chat' ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Marketing AI Chat</button>
        </div>
      </div>

      {activeTab === 'studio' && (
        <div className="ref-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Content Format</label>
              <select className="ref-input" style={{ width: '100%' }} value={contentType} onChange={(e) => setContentType(e.target.value)}>
                <option value="LinkedIn Post">LinkedIn Post</option>
                <option value="Email Broadcast">Email Broadcast</option>
                <option value="Blog Article">Blog Article</option>
                <option value="Ad Copy">Ad Copy</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Topic / Objective</label>
              <input type="text" className="ref-input" style={{ width: '100%' }} value={topic} onChange={(e) => setTopic(e.target.value)} />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Brand Tone</label>
              <input type="text" className="ref-input" style={{ width: '100%' }} value={tone} onChange={(e) => setTone(e.target.value)} />
            </div>
          </div>

          <button onClick={handleGenerateContent} disabled={generating} className="ref-btn" style={{ marginBottom: '1.5rem' }}>
            <Sparkles size={16} /> {generating ? 'Generating Content...' : 'Generate Marketing Content'}
          </button>

          {generatedContent && (
            <div className="ref-card" style={{ padding: '1.5rem', background: 'var(--input-bg)' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>Generated Content Preview:</h4>
              <textarea
                className="ref-input"
                rows={8}
                style={{ width: '100%', resize: 'vertical', lineHeight: 1.5, fontSize: '0.9rem' }}
                value={generatedContent}
                onChange={(e) => setGeneratedContent(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                <button onClick={() => navigator.clipboard.writeText(generatedContent)} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.8rem' }}>
                  <Copy size={14} /> Copy to Clipboard
                </button>
                <button onClick={() => alert('Campaign submitted to CEO Approval Center!')} className="ref-btn" style={{ fontSize: '0.8rem' }}>
                  Approve & Schedule Campaign
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'chat' && (
        <div style={{ height: '540px' }}>
          <AgentChat
            title="Marketing AI Agent"
            subtitle="Social media strategy, email campaigns, and marketing copy"
            icon={Megaphone}
            badge="Marketing Copywriter"
            sampleQuestions={[
              'Draft a LinkedIn announcement post',
              'Create an email newsletter for lead nurturing',
              'Generate 3 taglines for AI Employee Suite'
            ]}
            onSendMessage={(msg) => sendOrchestrateApi('marketing', msg)}
          />
        </div>
      )}
    </div>
  );
};

export default MarketingAgentView;
