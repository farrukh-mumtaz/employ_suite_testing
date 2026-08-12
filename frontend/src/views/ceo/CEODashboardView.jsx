import React, { useState } from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { 
  Search, 
  Sparkles, 
  MoreHorizontal, 
  Plus, 
  Filter, 
  Download, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  ArrowRight
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const CEODashboardView = ({ setActiveTab }) => {
  const { approvals, activityLogs, approveAction, rejectAction } = useAppStore();
  const pendingApprovals = approvals.filter((a) => a.status === 'pending');

  const [campaignSearch, setCampaignSearch] = useState('');

  // Donut chart data matching reference image "Mail Statistic"
  const mailStatData = [
    { name: 'Sent', value: 64, color: '#00564D' },
    { name: 'Pending', value: 24, color: '#EAB308' },
    { name: 'Cancel', value: 12, color: '#F43F5E' },
  ];

  // Stacked Bar chart data matching reference image "Engagement Analytics"
  const engagementData = [
    { month: 'Jan', fb: 30, insta: 20, yt: 15 },
    { month: 'Feb', fb: 45, insta: 25, yt: 18 },
    { month: 'Mar', fb: 32, insta: 15, yt: 12 },
    { month: 'Apr', fb: 55, insta: 30, yt: 20 },
    { month: 'May', fb: 38, insta: 22, yt: 15 },
    { month: 'Jun', fb: 48, insta: 28, yt: 18 },
    { month: 'Jul', fb: 60, insta: 35, yt: 22 },
    { month: 'Aug', fb: 35, insta: 20, yt: 14 },
    { month: 'Sep', fb: 52, insta: 30, yt: 20 },
    { month: 'Oct', fb: 42, insta: 24, yt: 16 },
    { month: 'Nov', fb: 36, insta: 20, yt: 14 },
    { month: 'Dec', fb: 48, insta: 28, yt: 18 },
  ];

  // Impression Cards matching reference image
  const impressionCards = [
    { brand: 'G', name: 'Ad Name GOCA #30', brandColor: '#EA4335', brandBg: '#FCE8E6', impressions: '245k', date: 'Jan 24-10-2023', path: 'M0 20 Q 30 5, 60 25 T 120 10' },
    { brand: 'f', name: 'Ad Name FACA #24', brandColor: '#1877F2', brandBg: '#E7F0FD', impressions: '558k', date: 'Jan 24-10-2023', path: 'M0 30 Q 30 10, 60 20 T 120 5' },
    { brand: '▶', name: 'Ad Name YOCA #20', brandColor: '#FF0000', brandBg: '#FFE6E6', impressions: '412k', date: 'Jan 24-10-2023', path: 'M0 25 Q 30 35, 60 15 T 120 20' },
  ];

  // Schedule Table items matching reference image
  const scheduleItems = [
    { no: '01', type: 'Social Ads', status: 'Active', date: '01.12.23' },
    { no: '02', type: 'Email Campaign', status: 'Pending', date: '01.12.23' },
    { no: '03', type: 'Social Ads', status: 'Active', date: '01.12.23' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Top Row: 3 Primary Cards matching Reference Image */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '1.25rem' }}>
        
        {/* Card 1: Featured "Campaign overview" Hero Card */}
        <div className="ref-card-hero" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>Campaign overview</span>
              <div style={{ display: 'flex', gap: '0.35rem', background: 'rgba(255,255,255,0.15)', padding: '4px 8px', borderRadius: '20px' }}>
                <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#FFFFFF', color: '#EA4335', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>G</span>
                <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#FFFFFF', color: '#1877F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>f</span>
                <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#FFFFFF', color: '#FF0000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800 }}>▶</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--brand-yellow)', lineHeight: 1 }}>65</span>
              <span style={{ fontSize: '0.85rem', opacity: 0.9 }}>Active Campaign</span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', opacity: 0.9, marginBottom: '1.25rem' }}>
              <span><strong>56</strong> Pending</span>
              <span>•</span>
              <span><strong>45</strong> Cancel</span>
              <span>•</span>
              <span><strong>75%</strong> Success rate</span>
            </div>
          </div>

          {/* Inner Search Capsule */}
          <div style={{ position: 'relative' }}>
            <Search size={16} color="#00564D" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              style={{ width: '100%', paddingLeft: '2.25rem', paddingRight: '0.85rem', height: '36px', borderRadius: '18px', border: 'none', background: '#FFFFFF', color: '#00564D', fontSize: '0.82rem', fontWeight: 600, outline: 'none' }}
              placeholder="Search Campaign"
              value={campaignSearch}
              onChange={(e) => setCampaignSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Card 2: "Mail Statistic" Donut/Pie Chart Card */}
        <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>Mail Statistic</h3>
            <MoreHorizontal size={18} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: '110px', height: '110px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={mailStatData} innerRadius={28} outerRadius={50} paddingAngle={2} dataKey="value">
                    {mailStatData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.78rem' }}>
              <div>
                <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>• Sent</div>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.72rem' }}>128 Mails</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>• Pending</div>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.72rem' }}>24 Mails</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>• Cancel</div>
                <div style={{ color: 'var(--text-dim)', fontSize: '0.72rem' }}>30 Mails</div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: "Traffic Effectives" Ring Gauges Card */}
        <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>Traffic Effectives</h3>
            <MoreHorizontal size={18} color="var(--text-dim)" style={{ cursor: 'pointer' }} />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.72rem', color: 'var(--text-dim)', marginBottom: '0.75rem' }}>
            <span>• Paid</span>
            <span>• Direct</span>
            <span>• Organic</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
            {/* Ring Gauge 1 */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid #00564D', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 auto' }}>
                70%
              </div>
            </div>
            {/* Ring Gauge 2 */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid #EAB308', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 auto' }}>
                24%
              </div>
            </div>
            {/* Ring Gauge 3 */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '4px solid #A0C0B8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 auto' }}>
                12%
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Middle/Bottom Main Grid matching Reference Image */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.1fr', gap: '1.25rem' }}>
        
        {/* Left Column: Ad Impression Sparkline Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {impressionCards.map((card, i) => (
            <div key={i} className="ref-card ref-card-hover" style={{ padding: '1.1rem 1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: card.brandBg, color: card.brandColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.8rem' }}>
                    {card.brand}
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>{card.name}</span>
                </div>
                <span className="ref-pill badge-green" style={{ fontSize: '0.68rem', padding: '0.1rem 0.45rem' }}>• Active</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>{card.impressions}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>Impressions • {card.date}</div>
                </div>

                {/* SVG Sparkline Graph */}
                <svg width="80" height="30" viewBox="0 0 120 40">
                  <path d={card.path} fill="none" stroke="#00564D" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Engagement Analytics & Schedule Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Engagement Analytics Stacked Bar Chart Card */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>Engagement Analytics</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <select className="ref-input" style={{ padding: '0.25rem 0.65rem', fontSize: '0.76rem', height: '30px' }}><option>Social media</option></select>
                <select className="ref-input" style={{ padding: '0.25rem 0.65rem', fontSize: '0.76rem', height: '30px' }}><option>Monthly</option></select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              <span><strong>+</strong> Add</span>
              <span>• Facebook (Dark Teal)</span>
              <span>• Instagram (Teal)</span>
              <span>• YouTube (Gray)</span>
            </div>

            <div style={{ width: '100%', height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={engagementData}>
                  <XAxis dataKey="month" stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px' }} />
                  <Bar dataKey="fb" stackId="a" fill="#00332E" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="insta" stackId="a" fill="#00564D" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="yt" stackId="a" fill="#E2E9E8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Schedule Data Table Card */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>Schedule</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="ref-btn ref-btn-secondary" style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem', height: '32px' }}><Filter size={12} /> Filter</button>
                <button className="ref-btn ref-btn-secondary" style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem', height: '32px' }}><Download size={12} /> Export</button>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left', color: 'var(--text-dim)' }}>
                  <th style={{ padding: '0.5rem', width: '40px' }}><input type="checkbox" /></th>
                  <th style={{ padding: '0.5rem' }}>No</th>
                  <th style={{ padding: '0.5rem' }}>Type</th>
                  <th style={{ padding: '0.5rem' }}>Status</th>
                  <th style={{ padding: '0.5rem' }}>Date & time</th>
                  <th style={{ padding: '0.5rem', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {scheduleItems.map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.65rem 0.5rem' }}><input type="checkbox" /></td>
                    <td style={{ padding: '0.65rem 0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>{item.no}</td>
                    <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-muted)' }}>{item.type}</td>
                    <td style={{ padding: '0.65rem 0.5rem' }}>
                      <span className={`ref-pill ${item.status === 'Active' ? 'badge-green' : 'badge-yellow'}`} style={{ padding: '0.1rem 0.45rem', fontSize: '0.68rem' }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-dim)' }}>{item.date}</td>
                    <td style={{ padding: '0.65rem 0.5rem', textAlign: 'right' }}><MoreHorizontal size={16} color="var(--text-dim)" style={{ cursor: 'pointer' }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CEODashboardView;
