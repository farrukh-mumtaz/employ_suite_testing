import React from 'react';
import { useAppStore } from '../../context/AppStoreContext';
import { FileText, Download, Eye, ShieldCheck, Lock } from 'lucide-react';

const MyDocumentsView = () => {
  const { documents } = useAppStore();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)' }}>My Documents & Policies</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Authorized company policies, employee handbook, and HR documents</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {documents.map((doc) => (
          <div key={doc.id} className="ref-card ref-card-hover" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(59, 130, 246, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3B82F6' }}>
                  <FileText size={18} />
                </div>
                <span className="ref-pill badge-blue" style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem' }}>{doc.category}</span>
              </div>

              <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
                {doc.name}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '1rem' }}>
                Size: {doc.size} • Updated: {doc.updated}
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => alert(`Opening ${doc.name}...`)} className="ref-btn ref-btn-secondary" style={{ flex: 1, fontSize: '0.78rem', padding: '0.4rem' }}>
                <Eye size={14} /> View
              </button>
              <button onClick={() => alert(`Downloading ${doc.name}...`)} className="ref-btn" style={{ flex: 1, fontSize: '0.78rem', padding: '0.4rem' }}>
                <Download size={14} /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyDocumentsView;
