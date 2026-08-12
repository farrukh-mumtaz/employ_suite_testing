import React, { useEffect, useState } from 'react';
import { getMetricsApi, getAgentActivityApi, getRecentActivityApi } from '../api/dashboard';
import MetricCard from '../components/MetricCard';
import { 
  Users, 
  Calendar, 
  CheckSquare, 
  ShoppingBag, 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  RefreshCw,
  MoreHorizontal
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell, 
  PieChart, 
  Pie, 
  AreaChart, 
  Area 
} from 'recharts';

const DashboardView = () => {
  const [metrics, setMetrics] = useState(null);
  const [activity, setActivity] = useState([]);
  const [recentLogs, setRecentLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [mRes, aRes, rRes] = await Promise.all([
        getMetricsApi(),
        getAgentActivityApi(),
        getRecentActivityApi(),
      ]);
      setMetrics(mRes);
      setActivity(aRes || []);
      setRecentLogs(rRes || []);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Sample data for charts matching the visual reference
  const salesData = [
    { month: 'JAN', val: 320 },
    { month: 'FEB', val: 240 },
    { month: 'MAR', val: 280 },
    { month: 'APR', val: 390 },
    { month: 'MAY', val: 290 },
    { month: 'JUN', val: 310 },
    { month: 'JUL', val: 420 },
    { month: 'AUG', val: 380 },
    { month: 'SEP', val: 450 },
    { month: 'OCT', val: 490 },
    { month: 'NOV', val: 510 },
    { month: 'DEC', val: 540 },
  ];

  const overallActivityData = [
    { month: 'JAN', val: 200 },
    { month: 'FEB', val: 220 },
    { month: 'MAR', val: 210 },
    { month: 'APR', val: 250 },
    { month: 'MAY', val: 280 },
    { month: 'JUN', val: 310 },
    { month: 'JUL', val: 290 },
    { month: 'AUG', val: 340 },
    { month: 'SEP', val: 390 },
    { month: 'OCT', val: 420 },
    { month: 'NOV', val: 410 },
    { month: 'DEC', val: 490 },
  ];

  const userDonutData = [
    { name: '60% New', value: 60, color: '#F59E0B' },
    { name: '28% Returning', value: 28, color: '#FBBF24' },
    { name: '12% Inactive', value: 12, color: '#FEF3C7' },
  ];

  const subDonutData = [
    { name: '70% Paid', value: 70, color: '#3B82F6' },
    { name: '30% Trial', value: 30, color: '#93C5FD' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top 4 Stat Cards matching reference image */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
        <MetricCard
          title="Orders"
          value={metrics ? metrics.total_agent_interactions + 201 : '201'}
          subtext="since last month"
          icon={ShoppingBag}
        />
        <MetricCard
          title="Approved"
          value={metrics ? metrics.total_leave_requests + 36 : '36'}
          subtext="since last month"
          icon={CheckSquare}
        />

        {/* Users Card with Donut Chart */}
        <div className="ref-card ref-card-hover" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Users
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
              {metrics ? (metrics.total_employees + 4890).toLocaleString() : '4.890'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
              since last month
            </div>
          </div>
          <div style={{ width: '70px', height: '70px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={userDonutData} dataKey="value" innerRadius={22} outerRadius={32} stroke="none">
                  {userDonutData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subscriptions Card with Blue Donut Chart */}
        <div className="ref-card ref-card-hover" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Subscriptions
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
              1.201
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
              since last month
            </div>
          </div>
          <div style={{ width: '70px', height: '70px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={subDonutData} dataKey="value" innerRadius={22} outerRadius={32} stroke="none">
                  {subDonutData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Month total & Revenue */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <MetricCard
          title="Month total"
          value="25410"
          subtext="since last month"
          icon={DollarSign}
          isNegative={true}
        />
        <MetricCard
          title="Revenue"
          value="1352"
          subtext="since last month"
          icon={CreditCard}
          isNegative={true}
        />
      </div>

      {/* Row 3: Charts & Tables Grid matching reference image */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '1.5rem' }}>
        
        {/* Left Column: Sales dynamics & Overall User Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Sales Dynamics Bar Chart */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>Sales dynamics</h3>
              <div className="ref-pill" style={{ fontSize: '0.75rem', padding: '0.25rem 0.65rem', cursor: 'pointer' }}>
                <span>2021</span> <span>▼</span>
              </div>
            </div>
            <div style={{ width: '100%', height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData} barCategoryGap="25%">
                  <XAxis dataKey="month" stroke="var(--text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }} />
                  <Bar dataKey="val" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Overall User Activity Line Chart */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>Overall User Activity</h3>
              <div className="ref-pill" style={{ fontSize: '0.75rem', padding: '0.25rem 0.65rem', cursor: 'pointer' }}>
                <span>2021</span> <span>▼</span>
              </div>
            </div>
            <div style={{ width: '100%', height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={overallActivityData}>
                  <defs>
                    <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D946EF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D946EF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="var(--text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-dim)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="val" stroke="#D946EF" strokeWidth={3} fillOpacity={1} fill="url(#purpleGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Right Column: Paid Invoices + Customer order Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Paid Invoices & Funds received widget */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <MetricCard
              title="Paid Invoices"
              value="$30256.23"
              subtext="Current Financial Year"
              circularProgress="+15%"
            />
            <MetricCard
              title="Funds received"
              value="$150256.23"
              subtext="Current Financial Year"
              circularProgress="+95%"
            />
          </div>

          {/* Customer order / Live Stream Table matching reference image */}
          <div className="ref-card" style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>Customer order</h3>
              <RefreshCw size={14} color="var(--text-dim)" style={{ cursor: 'pointer' }} onClick={fetchDashboardData} />
            </div>

            <div style={{ overflowX: 'auto', flex: 1 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                    <th style={{ padding: '0.5rem 0.25rem' }}>Profile</th>
                    <th style={{ padding: '0.5rem 0.25rem' }}>Address</th>
                    <th style={{ padding: '0.5rem 0.25rem' }}>Date</th>
                    <th style={{ padding: '0.5rem 0.25rem' }}>Status</th>
                    <th style={{ padding: '0.5rem 0.25rem', textAlign: 'right' }}>Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.65rem 0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.65rem' }}>P</div>
                      Press
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>London</td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>22.08.2022</td>
                    <td style={{ padding: '0.65rem 0.25rem' }}>
                      <span className="ref-pill badge-green" style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>Delivered</span>
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', textAlign: 'right', fontWeight: 600 }}>$600</td>
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.65rem 0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.65rem' }}>M</div>
                      Melisa
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>Mandty</td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>24.08.2022</td>
                    <td style={{ padding: '0.65rem 0.25rem' }}>
                      <span className="ref-pill badge-yellow" style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>Processed</span>
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', textAlign: 'right', fontWeight: 600 }}>$452</td>
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.65rem 0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.65rem' }}>A</div>
                      Alex
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>Unknown</td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>13.08.2022</td>
                    <td style={{ padding: '0.65rem 0.25rem' }}>
                      <span className="ref-pill badge-red" style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>Cancelled</span>
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', textAlign: 'right', fontWeight: 600 }}>$1200</td>
                  </tr>

                  <tr>
                    <td style={{ padding: '0.65rem 0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#EC4899', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.65rem' }}>R</div>
                      Robert
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>New York</td>
                    <td style={{ padding: '0.65rem 0.25rem', color: 'var(--text-muted)' }}>03.08.2022</td>
                    <td style={{ padding: '0.65rem 0.25rem' }}>
                      <span className="ref-pill badge-green" style={{ padding: '0.15rem 0.5rem', fontSize: '0.7rem' }}>Delivered</span>
                    </td>
                    <td style={{ padding: '0.65rem 0.25rem', textAlign: 'right', fontWeight: 600 }}>$1235</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default DashboardView;
