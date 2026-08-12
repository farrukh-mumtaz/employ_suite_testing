import React from 'react';
import { Bot, Users, TrendingUp, Megaphone, Headphones, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';

const AIEmployeesView = ({ setActiveTab }) => {
  const agents = [
    {
      id: 'hr_agent',
      name: 'AI HR Agent',
      status: 'Online',
      color: '#10B981',
      description: 'Handles employee HR questions, requests, policies, onboarding, and leave workflows.',
      tasksCompleted: 142,
      currentActivity: 'Evaluated leave request for Ahmed Khan',
      icon: Users,
    },
    {
      id: 'sales_agent',
      name: 'AI Sales Agent',
      status: 'Working',
      color: '#3B82F6',
      description: 'Helps manage leads, sales workflows, follow-ups, and customer opportunities.',
      tasksCompleted: 89,
      currentActivity: 'Qualifying enterprise lead ABC Corp ($24,500)',
      icon: TrendingUp,
    },
    {
      id: 'marketing_agent',
      name: 'AI Marketing Agent',
      status: 'Needs Review',
      color: '#F59E0B',
      description: 'Creates marketing content and assists with social campaigns, blogs, and marketing workflows.',
      tasksCompleted: 64,
      currentActivity: 'Drafted Q3 LinkedIn product release post',
      icon: Megaphone,
    },
    {
      id: 'support_agent',
      name: 'AI Support Agent',
      status: 'Online',
      color: '#10B981',
      description: 'Handles customer support requests, tickets, password reset links, order tracking, and refund policy RAG.',
      tasksCompleted: 310,
      currentActivity: 'Resolved ticket #1042 password reset',
      icon: Headphones,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
          AI Employees Hub
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Your digital workforce — autonomous agents running 24/7 across your business
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
        {agents.map((agent) => {
          const Icon = agent.icon;
          return (
            <div key={agent.id} className="ref-card ref-card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--pill-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>{agent.name}</h3>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-dim)' }}>Digital Employee</div>
                    </div>
                  </div>

                  <span className="ref-pill" style={{ color: agent.color, borderColor: agent.color, fontSize: '0.72rem' }}>
                    ● {agent.status}
                  </span>
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                  {agent.description}
                </p>

                <div style={{ background: 'var(--input-bg)', padding: '0.85rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginBottom: '1.25rem', fontSize: '0.8rem' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600, marginBottom: '0.2rem' }}>Current Activity:</div>
                  <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>{agent.currentActivity}</div>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                  {agent.tasksCompleted} tasks completed
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setActiveTab(agent.id)} className="ref-btn ref-btn-secondary" style={{ fontSize: '0.78rem', padding: '0.4rem 0.75rem' }}>
                    Chat with Agent
                  </button>
                  <button onClick={() => setActiveTab(agent.id)} className="ref-btn" style={{ fontSize: '0.78rem', padding: '0.4rem 0.85rem' }}>
                    Open Agent <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AIEmployeesView;
