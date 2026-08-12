import React, { useState } from 'react';
import { Workflow, Plus, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

const AutomationsView = () => {
  const [showBuilder, setShowBuilder] = useState(false);

  const automations = [
    { id: 'AUT-1', name: 'New Lead Inbound Follow-up', agent: 'Sales Agent', status: 'Active', triggers: 'New Contact Form Submission', actions: 'Draft Personalized Email & Request Approval' },
    { id: 'AUT-2', name: 'Employee Leave Request Processing', agent: 'HR Agent', status: 'Active', triggers: 'Employee Leave Application', actions: 'Policy Verification & Route to CEO Approval' },
    { id: 'AUT-3', name: 'Support Ticket Classification & Triage', agent: 'Support Agent', status: 'Active', triggers: 'Incoming Customer Email', actions: 'RAG Knowledge Lookup & Auto-reply' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
            Workflow Automations & Builder
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Design autonomous multi-step pipelines connecting AI digital agents to enterprise APIs
          </p>
        </div>

        <button onClick={() => setShowBuilder(!showBuilder)} className="ref-btn">
          <Plus size={16} /> {showBuilder ? 'View Automations List' : 'Create Automation'}
        </button>
      </div>

      {showBuilder ? (
        /* Visual Workflow Builder Prototype matching PRD section 27 */
        <div className="ref-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1.5rem' }}>
            Visual Automation Builder Studio
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', background: 'var(--input-bg)', padding: '2rem 1rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
            <div className="ref-card" style={{ padding: '1rem 1.25rem', textAlign: 'center', borderColor: '#3B82F6' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 700 }}>TRIGGER</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>⚡ Inbound Email Received</div>
            </div>

            <ArrowRight size={20} color="var(--primary-accent)" />

            <div className="ref-card" style={{ padding: '1rem 1.25rem', textAlign: 'center', borderColor: '#8B5CF6' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 700 }}>AI AGENT</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>🤖 LangGraph Classifier</div>
            </div>

            <ArrowRight size={20} color="var(--primary-accent)" />

            <div className="ref-card" style={{ padding: '1rem 1.25rem', textAlign: 'center', borderColor: '#F59E0B' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 700 }}>HUMAN APPROVAL</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>🛡️ CEO Approval Check</div>
            </div>

            <ArrowRight size={20} color="var(--primary-accent)" />

            <div className="ref-card" style={{ padding: '1rem 1.25rem', textAlign: 'center', borderColor: '#10B981' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 700 }}>ACTION</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>✉️ Dispatch Final Email</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', gap: '0.75rem' }}>
            <button onClick={() => setShowBuilder(false)} className="ref-btn ref-btn-secondary">Cancel</button>
            <button onClick={() => { alert('Automation pipeline deployed successfully!'); setShowBuilder(false); }} className="ref-btn">Deploy Workflow</button>
          </div>
        </div>
      ) : (
        /* Automations List */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {automations.map((aut) => (
            <div key={aut.id} className="ref-card ref-card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="ref-pill badge-green" style={{ fontSize: '0.7rem' }}>● {aut.status}</span>
                  <span className="ref-pill badge-blue" style={{ fontSize: '0.7rem' }}>{aut.agent}</span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                  {aut.name}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  <strong>Trigger:</strong> {aut.triggers}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <strong>Action:</strong> {aut.actions}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.85rem', marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={() => alert(`Running mock execution for ${aut.name}...`)} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem' }}>
                  <Play size={14} /> Run Test
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AutomationsView;
