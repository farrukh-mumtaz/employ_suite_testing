import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, ShieldCheck, Briefcase, Calendar, Building, Phone } from 'lucide-react';

const MyProfileView = () => {
  const { user, role } = useAuth();

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #10B981, #059669)',
          color: '#FFFFFF',
          fontSize: '1.75rem',
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1rem auto',
          boxShadow: '0 4px 16px rgba(16, 185, 129, 0.25)'
        }}>
          {user?.name ? user.name.charAt(0) : 'A'}
        </div>

        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
          {user?.name || 'Ahmed Khan'}
        </h2>
        <span className="ref-pill badge-green" style={{ fontSize: '0.78rem', marginBottom: '1.5rem' }}>
          Senior Software Engineer • ID #EMP-402
        </span>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left', background: 'var(--input-bg)', padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>Department</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.15rem' }}>Engineering</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>Reporting Manager</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.15rem' }}>Farrukh Mumtaz (CEO)</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>Email Address</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.15rem' }}>{user?.email || 'ahmed@ai-employee.com'}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>Joining Date</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.15rem' }}>January 15, 2024</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfileView;
