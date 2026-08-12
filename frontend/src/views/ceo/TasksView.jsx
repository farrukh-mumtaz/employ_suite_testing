import React, { useState } from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { CheckSquare, Filter, Plus, Clock } from 'lucide-react';

const TasksView = () => {
  const { tasks } = useAppStore();
  const [filter, setFilter] = useState('All');

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'Completed') return t.status === 'Completed';
    if (filter === 'In Progress') return t.status === 'In Progress';
    if (filter === 'HR') return t.agent.includes('HR');
    if (filter === 'Sales') return t.agent.includes('Sales');
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
            Unified AI Workforce Tasks
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Track and assign automated tasks across all digital employees
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['All', 'HR', 'Sales', 'In Progress', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '0.35rem 0.85rem',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                background: filter === tab ? 'var(--primary-accent)' : 'var(--pill-bg)',
                color: filter === tab ? '#FFFFFF' : 'var(--text-muted)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
              <th style={{ padding: '0.65rem' }}>Task ID</th>
              <th style={{ padding: '0.65rem' }}>Task Name</th>
              <th style={{ padding: '0.65rem' }}>Assigned Agent</th>
              <th style={{ padding: '0.65rem' }}>Priority</th>
              <th style={{ padding: '0.65rem' }}>Due Date</th>
              <th style={{ padding: '0.65rem', textAlign: 'right' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem 0.65rem', fontWeight: 700, color: 'var(--text-main)' }}>{task.id}</td>
                <td style={{ padding: '0.75rem 0.65rem', fontWeight: 600, color: 'var(--text-main)' }}>{task.name}</td>
                <td style={{ padding: '0.75rem 0.65rem' }}>
                  <span className="ref-pill badge-blue" style={{ fontSize: '0.7rem' }}>{task.agent}</span>
                </td>
                <td style={{ padding: '0.75rem 0.65rem', color: task.priority === 'High' || task.priority === 'Critical' ? 'var(--rose-accent)' : 'var(--text-muted)' }}>{task.priority}</td>
                <td style={{ padding: '0.75rem 0.65rem', color: 'var(--text-dim)' }}>{task.dueDate}</td>
                <td style={{ padding: '0.75rem 0.65rem', textAlign: 'right' }}>
                  <span className={`ref-pill ${task.status === 'Completed' ? 'badge-green' : task.status === 'In Progress' ? 'badge-blue' : 'badge-yellow'}`} style={{ fontSize: '0.7rem' }}>
                    {task.status}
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

export default TasksView;
