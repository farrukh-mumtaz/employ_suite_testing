import React from 'react';
import MetricCard from '../../components/MetricCard';
import { BarChart2, TrendingUp, Users, Headphones, Megaphone } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';

const AnalyticsView = () => {
  const agentPerformance = [
    { name: 'HR Agent', tasks: 142, speed: '2.1s', accuracy: '99%' },
    { name: 'Sales Agent', tasks: 89, speed: '3.4s', accuracy: '94%' },
    { name: 'Marketing Agent', tasks: 64, speed: '4.1s', accuracy: '96%' },
    { name: 'Support Agent', status: 'Online', tasks: 310, speed: '1.8s', accuracy: '98%' },
  ];

  const resolutionData = [
    { day: 'Mon', tickets: 65, sales: 12 },
    { day: 'Tue', tickets: 82, sales: 18 },
    { day: 'Wed', tickets: 74, sales: 24 },
    { day: 'Thu', tickets: 91, sales: 19 },
    { day: 'Fri', tickets: 88, sales: 28 },
    { day: 'Sat', tickets: 45, sales: 14 },
    { day: 'Sun', tickets: 30, sales: 8 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
          Workforce Analytics & ROI
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Comprehensive performance metrics across AI Digital Employees
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.1rem' }}>
        <MetricCard title="Tasks Automated" value="605" subtext="this week" icon={BarChart2} />
        <MetricCard title="Automation Rate" value="94.2%" subtext="routine work automated" icon={TrendingUp} />
        <MetricCard title="Human Approval Rate" value="98.5%" subtext="CEO approvals granted" icon={Users} />
        <MetricCard title="Avg Response Speed" value="2.3s" subtext="across all graphs" icon={Headphones} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Weekly Resolution Chart */}
        <div className="ref-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
            Weekly Support & Sales Velocity
          </h3>
          <div style={{ width: '100%', height: '220px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resolutionData}>
                <XAxis dataKey="day" stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                <Bar dataKey="tickets" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sales" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Agent Performance Table */}
        <div className="ref-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>
            AI Employee Efficiency Metrics
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                <th style={{ padding: '0.6rem' }}>Agent</th>
                <th style={{ padding: '0.6rem' }}>Tasks</th>
                <th style={{ padding: '0.6rem' }}>Latency</th>
                <th style={{ padding: '0.6rem', textAlign: 'right' }}>Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {agentPerformance.map((ag, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.65rem', fontWeight: 700, color: 'var(--text-main)' }}>{ag.name}</td>
                  <td style={{ padding: '0.65rem', color: 'var(--text-muted)' }}>{ag.tasks}</td>
                  <td style={{ padding: '0.65rem', color: 'var(--text-muted)' }}>{ag.speed}</td>
                  <td style={{ padding: '0.65rem', textAlign: 'right' }}>
                    <span className="ref-pill badge-green" style={{ fontSize: '0.7rem' }}>{ag.accuracy}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
