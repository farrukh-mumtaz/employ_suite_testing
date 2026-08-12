import React from 'react';

const MetricCard = ({ title, value, subtext, icon: Icon, isWarning = false }) => {
  return (
    <div 
      className={`ref-card ${isWarning ? 'ref-card-peach' : 'ref-card-hover'}`}
      style={{
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {Icon && (
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: isWarning ? 'rgba(230, 90, 60, 0.15)' : 'rgba(42, 157, 143, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isWarning ? '#C85A3C' : '#2A9D8F',
          }}>
            <Icon size={22} />
          </div>
        )}
        <div>
          <div style={{ fontSize: '1.45rem', fontWeight: 800, color: isWarning ? '#C85A3C' : 'var(--text-main)', letterSpacing: '-0.02em' }}>
            {value}
          </div>
          <div style={{ fontSize: '0.8rem', color: isWarning ? '#D4755C' : 'var(--text-muted)', fontWeight: 500, marginTop: '0.1rem' }}>
            {title}
          </div>
        </div>
      </div>

      {subtext && (
        <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600 }}>
          {subtext}
        </span>
      )}
    </div>
  );
};

export default MetricCard;
