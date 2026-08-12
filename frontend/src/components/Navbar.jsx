import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useAppStore } from '../context/AppStoreContext';
import GlobalCommandModal from './common/GlobalCommandModal';
import { Search, Sun, Moon, Bell, Settings, Crown, UserCheck, Sparkles } from 'lucide-react';

const Navbar = ({ activeTab }) => {
  const { user, role, loginAsCEO, loginAsEmployee } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications, markAllNotificationsRead } = useAppStore();

  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const isCEO = role === 'ceo' || role === 'admin';

  return (
    <>
      <header 
        style={{ 
          background: 'transparent', 
          padding: '1.25rem 2.25rem 0.5rem 2.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'background-color 0.25s ease'
        }}
      >
        {/* Left: User Profile Avatar & Name matching Reference Image */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #00A896, #00564D)',
            color: '#FFFFFF',
            fontSize: '1rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0, 51, 46, 0.15)'
          }}>
            {user?.name ? user.name.charAt(0) : 'F'}
          </div>
          <div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
              {user?.name || 'Floyd Miles'}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {isCEO ? 'Executive Director' : 'Senior Staff Member'}
            </div>
          </div>
        </div>

        {/* Right Controls matching Reference Header: Search, Notifications, Settings Cog, Role Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          
          {/* Search Capsule Bar matching Reference Header */}
          <div style={{ position: 'relative', width: '220px' }}>
            <Search size={16} color="var(--text-dim)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="ref-input"
              style={{ width: '100%', paddingLeft: '2.25rem', paddingRight: '0.85rem', height: '38px', borderRadius: '20px', fontSize: '0.84rem' }}
              placeholder="Search"
              onClick={() => setIsCommandOpen(true)}
              readOnly
            />
          </div>

          {/* Ask AI Command Button */}
          <button
            onClick={() => setIsCommandOpen(true)}
            className="ref-btn"
            style={{
              height: '38px',
              padding: '0 0.85rem',
              borderRadius: '20px',
              fontSize: '0.8rem',
              background: 'var(--primary-accent)',
            }}
          >
            <Sparkles size={14} /> Ask AI
          </button>

          {/* Role Switcher Pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'var(--bg-card)',
            padding: '2px',
            borderRadius: '20px',
            border: '1px solid var(--border-color)',
            height: '38px'
          }}>
            <button
              onClick={loginAsCEO}
              style={{
                background: isCEO ? 'var(--primary-accent)' : 'transparent',
                border: 'none',
                color: isCEO ? '#FFFFFF' : 'var(--text-muted)',
                padding: '0.25rem 0.65rem',
                borderRadius: '16px',
                fontSize: '0.74rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <Crown size={12} /> CEO
            </button>
            <button
              onClick={loginAsEmployee}
              style={{
                background: !isCEO ? 'var(--brand-cyan)' : 'transparent',
                border: 'none',
                color: !isCEO ? '#FFFFFF' : 'var(--text-muted)',
                padding: '0.25rem 0.65rem',
                borderRadius: '16px',
                fontSize: '0.74rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              <UserCheck size={12} /> Employee
            </button>
          </div>

          {/* Theme Switcher Pill */}
          <button
            onClick={toggleTheme}
            style={{
              height: '38px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '20px',
              padding: '4px 8px',
              cursor: 'pointer',
            }}
            title="Toggle Light / Dark Theme"
          >
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: theme === 'light' ? 'var(--primary-accent)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme === 'light' ? '#FFFFFF' : 'var(--text-dim)',
            }}>
              <Sun size={12} />
            </div>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: theme === 'dark' ? 'var(--primary-accent)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme === 'dark' ? '#FFFFFF' : 'var(--text-dim)',
            }}>
              <Moon size={12} />
            </div>
          </button>

          {/* Notifications Bell matching Reference Header */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="ref-btn ref-btn-secondary"
              style={{ width: '38px', height: '38px', padding: 0, borderRadius: '50%', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              title="Notifications"
            >
              <Bell size={18} color="var(--text-muted)" />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-coral)',
                  color: '#FFFFFF',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Dropdown */}
            {showNotifications && (
              <div className="ref-card" style={{
                position: 'absolute',
                top: '2.75rem',
                right: 0,
                width: '320px',
                padding: '1rem',
                zIndex: 100,
                boxShadow: 'var(--shadow-card)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>Notifications</span>
                  <button
                    onClick={markAllNotificationsRead}
                    style={{ background: 'none', border: 'none', color: 'var(--primary-accent)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Mark all read
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '240px', overflowY: 'auto' }}>
                  {notifications.map((n) => (
                    <div key={n.id} style={{ padding: '0.65rem', borderRadius: '10px', background: n.unread ? 'var(--pill-bg)' : 'transparent', border: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
                      <div style={{ color: 'var(--text-main)', fontWeight: n.unread ? 600 : 400, marginBottom: '0.2rem' }}>{n.text}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Settings Cog Icon matching Reference Header */}
          <button
            onClick={() => alert('Settings menu opened')}
            className="ref-btn ref-btn-secondary"
            style={{ width: '38px', height: '38px', padding: 0, borderRadius: '50%', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="Settings"
          >
            <Settings size={18} color="var(--text-muted)" />
          </button>
        </div>
      </header>

      {/* Global AI Command Modal */}
      <GlobalCommandModal isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </>
  );
};

export default Navbar;
