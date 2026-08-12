import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Mail, Lock, User, ArrowRight, AlertCircle, ShieldCheck, Sun, Moon, UserCheck, Crown } from 'lucide-react';

const AuthView = () => {
  const { login, signup, loginAsCEO, loginAsEmployee } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('ceo@ai-employee.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(name, email, password);
        setSuccess('Account created successfully! Logging you in...');
        setTimeout(async () => {
          await login(email, password);
        }, 1000);
      }
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--bg-main)',
      padding: '1.5rem',
      position: 'relative',
      transition: 'background-color 0.25s ease'
    }}>
      {/* Theme Toggle Top Right */}
      <button
        onClick={toggleTheme}
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          padding: '4px 8px',
          cursor: 'pointer',
          boxShadow: 'var(--shadow-card)'
        }}
        title="Toggle Theme"
      >
        <div style={{
          width: '22px',
          height: '22px',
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
          width: '22px',
          height: '22px',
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

      {/* Main Login Card matching Catalog Design System */}
      <div className="ref-card" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem 2rem' }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'var(--brand-cyan)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '1.1rem',
            margin: '0 auto 0.75rem auto',
            boxShadow: '0 4px 12px rgba(0, 168, 150, 0.25)'
          }}>
            AI
          </div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.01em', marginBottom: '0.25rem' }}>
            AI Employee Suite
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Sign in to access your digital workforce
          </p>
        </div>

        {/* 1-Click Demo Login Bar */}
        <div style={{
          background: 'var(--pill-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '18px',
          padding: '0.85rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            1-Click Demo Quick Start:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              onClick={loginAsCEO}
              className="ref-btn"
              style={{ fontSize: '0.78rem', padding: '0.5rem', background: 'var(--primary-accent)' }}
            >
              <Crown size={14} /> Continue as CEO
            </button>
            <button
              onClick={loginAsEmployee}
              className="ref-btn ref-btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.5rem' }}
            >
              <UserCheck size={14} /> Continue as Employee
            </button>
          </div>
        </div>

        {/* Tab Toggle Pill */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          background: 'var(--input-bg)',
          padding: '4px',
          borderRadius: '18px',
          border: '1px solid var(--border-color)',
          marginBottom: '1.25rem'
        }}>
          <button
            type="button"
            onClick={() => { setIsLogin(true); setError(null); setSuccess(null); }}
            style={{
              padding: '0.5rem',
              borderRadius: '14px',
              border: 'none',
              background: isLogin ? 'var(--bg-card)' : 'transparent',
              color: isLogin ? 'var(--text-main)' : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              boxShadow: isLogin ? 'var(--shadow-card)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsLogin(false); setError(null); setSuccess(null); }}
            style={{
              padding: '0.5rem',
              borderRadius: '14px',
              border: 'none',
              background: !isLogin ? 'var(--bg-card)' : 'transparent',
              color: !isLogin ? 'var(--text-main)' : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              boxShadow: !isLogin ? 'var(--shadow-card)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderRadius: '12px', background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.25)', color: 'var(--rose-accent)', fontSize: '0.84rem', marginBottom: '1.25rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.25)', color: 'var(--emerald-accent)', fontSize: '0.84rem', marginBottom: '1.25rem' }}>
            <ShieldCheck size={16} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!isLogin && (
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  required
                  className="ref-input"
                  style={{ width: '100%', paddingLeft: '2.75rem' }}
                  placeholder="Floyd Miles"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="email"
                required
                className="ref-input"
                style={{ width: '100%', paddingLeft: '2.75rem' }}
                placeholder="ceo@ai-employee.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password"
                required
                className="ref-input"
                style={{ width: '100%', paddingLeft: '2.75rem' }}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="ref-btn"
            style={{ width: '100%', marginTop: '0.5rem', padding: '0.85rem' }}
          >
            {loading ? 'Processing...' : (
              <>
                {isLogin ? 'Sign In to Portal' : 'Create Account'} <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthView;
