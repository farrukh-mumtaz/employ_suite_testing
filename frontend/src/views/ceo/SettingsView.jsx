import React, { useState } from 'react';
import { Settings, Shield, User, Bell, Key, Cpu, Link } from 'lucide-react';

const SettingsView = () => {
  const [groqKey, setGroqKey] = useState('gsk_••••••••••••••••••••••••');
  const [model, setModel] = useState('llama-3.3-70b-versatile');

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.25rem' }}>
          Suite & Agent Settings
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Configure AI LLM providers, workforce permissions, and platform integrations
        </p>
      </div>

      {/* AI LLM Settings */}
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Cpu size={20} color="var(--primary-accent)" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>AI Model & Infrastructure Config</h3>
        </div>

        <div>
          <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Groq API Key</label>
          <input
            type="password"
            className="ref-input"
            style={{ width: '100%' }}
            value={groqKey}
            onChange={(e) => setGroqKey(e.target.value)}
          />
        </div>

        <div>
          <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Default Model Architecture</label>
          <select className="ref-input" style={{ width: '100%' }} value={model} onChange={(e) => setModel(e.target.value)}>
            <option value="llama-3.3-70b-versatile">llama-3.3-70b-versatile (Recommended)</option>
            <option value="llama-3.1-8b-instant">llama-3.1-8b-instant (Fast)</option>
            <option value="mixtral-8x7b-32768">mixtral-8x7b-32768</option>
          </select>
        </div>

        <button onClick={() => alert('Settings saved!')} className="ref-btn" style={{ alignSelf: 'flex-start' }}>Save Configuration</button>
      </div>

      {/* Integrations */}
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <Link size={20} color="var(--emerald-accent)" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>Enterprise Integrations</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="ref-card" style={{ padding: '1rem', background: 'var(--input-bg)' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>n8n Workflow Automation</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--emerald-accent)', fontWeight: 600, marginTop: '0.2rem' }}>✓ Connected via n8n-mcp</div>
          </div>
          <div className="ref-card" style={{ padding: '1rem', background: 'var(--input-bg)' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>FastAPI Backend</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--emerald-accent)', fontWeight: 600, marginTop: '0.2rem' }}>✓ Connected to http://127.0.0.1:8000</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
