import React, { useState, useEffect } from 'react';
import { 
  Upload, 
  FileText, 
  Trash2, 
  Search, 
  CheckCircle, 
  AlertCircle, 
  Bot, 
  Sparkles, 
  Database,
  Layers,
  Plus,
  RefreshCw,
  FileUp,
  Sliders
} from 'lucide-react';
import {
  uploadKnowledgeFileApi,
  addRawTextKnowledgeApi,
  listKnowledgeDocumentsApi,
  deleteKnowledgeDocumentApi,
  testVectorSearchApi
} from '../api/knowledge';

const KnowledgeBaseView = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Upload Form State
  const [selectedFile, setSelectedFile] = useState(null);
  const [targetAgent, setTargetAgent] = useState('all');

  // Text Policy Form State
  const [activeInputMode, setActiveInputMode] = useState('file'); // 'file' or 'text'
  const [textTitle, setTextTitle] = useState('');
  const [textContent, setTextContent] = useState('');

  // Sandbox Test Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAgentTarget, setSearchAgentTarget] = useState('all');
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const data = await listKnowledgeDocumentsApi();
      setDocuments(data);
    } catch (err) {
      console.error("Failed to load documents:", err);
      setError("Failed to fetch knowledge base documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUploadFile = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError("Please select a file to upload");
      return;
    }

    setUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await uploadKnowledgeFileApi(selectedFile, targetAgent);
      setSuccess(res.message || "Document successfully ingested into RAG Knowledge Base");
      setSelectedFile(null);
      fetchDocuments();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveTextPolicy = async (e) => {
    e.preventDefault();
    if (!textTitle.trim() || !textContent.trim()) {
      setError("Please provide both a title and text content");
      return;
    }

    setUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await addRawTextKnowledgeApi(textTitle, textContent, targetAgent);
      setSuccess(res.message || "Policy text successfully added");
      setTextTitle('');
      setTextContent('');
      fetchDocuments();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to save policy");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (sourceName) => {
    if (!window.confirm(`Are you sure you want to delete '${sourceName}' from RAG Knowledge Base?`)) return;

    try {
      await deleteKnowledgeDocumentApi(sourceName);
      setSuccess(`Deleted '${sourceName}'`);
      fetchDocuments();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || "Failed to delete document");
    }
  };

  const handleTestSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearching(true);
    try {
      const res = await testVectorSearchApi(searchQuery, searchAgentTarget, 3);
      setSearchResults(res);
    } catch (err) {
      console.error("Vector search test error:", err);
    } finally {
      setSearching(false);
    }
  };

  const agentOptions = [
    { id: 'all', label: 'All Agents', color: '#00A896' },
    { id: 'hr', label: 'HR Agent', color: '#10B981' },
    { id: 'sales', label: 'Sales Agent', color: '#3B82F6' },
    { id: 'support', label: 'Support Agent', color: '#F59E0B' },
    { id: 'marketing', label: 'Marketing Agent', color: '#EC4899' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '2rem' }}>
      {/* Header Card */}
      <div className="ref-card" style={{ padding: '1.5rem 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '14px',
            background: 'var(--hero-card-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF'
          }}>
            <Database size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <h1 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)' }}>RAG Knowledge Base & Policy Studio</h1>
              <span className="ref-pill badge-green" style={{ fontSize: '0.72rem' }}>BGE-M3 Vector Embeddings</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Upload company PDFs, Word documents, or policy files to ground AI Agents in official organizational rules.
            </p>
          </div>
        </div>

        <button
          onClick={fetchDocuments}
          className="ref-btn ref-btn-secondary"
          style={{ fontSize: '0.82rem', padding: '0.5rem 0.9rem' }}
        >
          <RefreshCw size={14} className={loading ? 'spin' : ''} /> Refresh Catalog
        </button>
      </div>

      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.85rem 1.25rem', borderRadius: '12px', background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.25)', color: 'var(--rose-accent)', fontSize: '0.86rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.85rem 1.25rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.25)', color: 'var(--emerald-accent)', fontSize: '0.86rem' }}>
          <CheckCircle size={18} />
          <span>{success}</span>
        </div>
      )}

      {/* Main Grid: Upload Form (Left) & Active Documents (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 420px) 1fr', gap: '1.5rem' }}>
        
        {/* Left Column: Upload / Add Policy Form */}
        <div className="ref-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Plus size={18} color="var(--primary-accent)" /> Ingest Knowledge Document
            </h2>

            {/* Toggle Input Mode */}
            <div style={{ display: 'flex', background: 'var(--input-bg)', padding: '3px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <button
                type="button"
                onClick={() => setActiveInputMode('file')}
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: '9px',
                  border: 'none',
                  background: activeInputMode === 'file' ? 'var(--bg-card)' : 'transparent',
                  color: activeInputMode === 'file' ? 'var(--text-main)' : 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Upload File
              </button>
              <button
                type="button"
                onClick={() => setActiveInputMode('text')}
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: '9px',
                  border: 'none',
                  background: activeInputMode === 'text' ? 'var(--bg-card)' : 'transparent',
                  color: activeInputMode === 'text' ? 'var(--text-main)' : 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Paste Text
              </button>
            </div>
          </div>

          {/* Target Agent Selector */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Target AI Agent Scope:
            </label>
            <select
              value={targetAgent}
              onChange={(e) => setTargetAgent(e.target.value)}
              className="ref-input"
              style={{ width: '100%', fontSize: '0.86rem', cursor: 'pointer' }}
            >
              <option value="all">🌐 All Agents (Global Policy)</option>
              <option value="hr">👥 HR Agent (Leave & Onboarding Rules)</option>
              <option value="sales">📈 Sales Agent (Pricing & Pitch Rules)</option>
              <option value="support">🎧 Support Agent (Troubleshooting & FAQs)</option>
              <option value="marketing">📢 Marketing Agent (Brand & Campaign Rules)</option>
            </select>
          </div>

          {activeInputMode === 'file' ? (
            <form onSubmit={handleUploadFile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Drag & Drop Dropzone */}
              <div 
                style={{
                  border: '2px dashed var(--border-color)',
                  borderRadius: '16px',
                  padding: '1.75rem 1rem',
                  textAlign: 'center',
                  background: 'var(--input-bg)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onClick={() => document.getElementById('file-upload-input').click()}
              >
                <input
                  id="file-upload-input"
                  type="file"
                  accept=".pdf,.docx,.doc,.txt,.md"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
                <FileUp size={36} color="var(--primary-accent)" style={{ marginBottom: '0.5rem' }} />
                {selectedFile ? (
                  <div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>
                      {selectedFile.name}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </span>
                  </div>
                ) : (
                  <div>
                    <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-main)', display: 'block' }}>
                      Click to choose or drop document
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                      Supports PDF, DOCX, TXT, MD files
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={uploading || !selectedFile}
                className="ref-btn"
                style={{ width: '100%', opacity: uploading || !selectedFile ? 0.6 : 1 }}
              >
                {uploading ? (
                  <>
                    <RefreshCw size={16} className="spin" /> Processing & Ingesting Embeddings...
                  </>
                ) : (
                  <>
                    <Upload size={16} /> Ingest File into RAG DB
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSaveTextPolicy} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Policy Document Title:
                </label>
                <input
                  type="text"
                  className="ref-input"
                  style={{ width: '100%' }}
                  placeholder="e.g. Q3 Sales Discount & Executive Approval Limits"
                  value={textTitle}
                  onChange={(e) => setTextTitle(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Policy Instructions & Content:
                </label>
                <textarea
                  className="ref-input"
                  style={{ width: '100%', height: '140px', resize: 'vertical', fontFamily: 'inherit' }}
                  placeholder="Type or paste policy rules here. These will be vectorized into RAG embeddings..."
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={uploading || !textTitle.trim() || !textContent.trim()}
                className="ref-btn"
                style={{ width: '100%', opacity: uploading || !textTitle.trim() || !textContent.trim() ? 0.6 : 1 }}
              >
                {uploading ? (
                  <>
                    <RefreshCw size={16} className="spin" /> Ingesting Embeddings...
                  </>
                ) : (
                  <>
                    <Upload size={16} /> Save & Vectorize Policy
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Active Documents Table & Sandbox */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Active Knowledge Sources Table */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={18} color="var(--primary-accent)" /> Active Knowledge Base Documents
              </h2>
              <span className="ref-pill badge-blue" style={{ fontSize: '0.75rem' }}>
                {documents.length} Source File{documents.length !== 1 ? 's' : ''}
              </span>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Loading knowledge base catalog...
              </div>
            ) : documents.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem', background: 'var(--input-bg)', borderRadius: '16px', border: '1px dashed var(--border-color)' }}>
                <Database size={32} color="var(--text-dim)" style={{ marginBottom: '0.5rem' }} />
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block' }}>
                  No knowledge documents uploaded yet
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                  Upload a PDF, DOCX, or policy text file on the left to ground your AI agents.
                </span>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                      <th style={{ padding: '0.6rem 0.8rem' }}>DOCUMENT SOURCE</th>
                      <th style={{ padding: '0.6rem 0.8rem' }}>TARGET AGENT</th>
                      <th style={{ padding: '0.6rem 0.8rem' }}>CHUNKS</th>
                      <th style={{ padding: '0.6rem 0.8rem' }}>ADDED DATE</th>
                      <th style={{ padding: '0.6rem 0.8rem', textAlign: 'right' }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc, idx) => {
                      const agentObj = agentOptions.find(a => a.id === doc.agent_target) || agentOptions[0];
                      return (
                        <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                          <td style={{ padding: '0.75rem 0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                              <FileText size={15} color="var(--primary-accent)" />
                              <span>{doc.source}</span>
                            </div>
                          </td>
                          <td style={{ padding: '0.75rem 0.8rem' }}>
                            <span 
                              className="ref-pill" 
                              style={{ 
                                fontSize: '0.7rem', 
                                padding: '0.15rem 0.5rem',
                                color: agentObj.color,
                                borderColor: agentObj.color + '40',
                                background: agentObj.color + '15'
                              }}
                            >
                              {agentObj.label}
                            </span>
                          </td>
                          <td style={{ padding: '0.75rem 0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                            {doc.chunks} vector chunk{doc.chunks !== 1 ? 's' : ''}
                          </td>
                          <td style={{ padding: '0.75rem 0.8rem', color: 'var(--text-dim)', fontSize: '0.78rem' }}>
                            {doc.created_at}
                          </td>
                          <td style={{ padding: '0.75rem 0.8rem', textAlign: 'right' }}>
                            <button
                              onClick={() => handleDelete(doc.source)}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'var(--rose-accent)',
                                cursor: 'pointer',
                                padding: '0.3rem 0.5rem',
                                borderRadius: '8px'
                              }}
                              title="Delete source from Knowledge Base"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Live Vector Search Testing Sandbox */}
          <div className="ref-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} color="var(--brand-cyan)" /> CEO Vector Retrieval Sandbox
              </h2>
              <span className="ref-pill badge-yellow" style={{ fontSize: '0.72rem' }}>Interactive RAG Tester</span>
            </div>

            <form onSubmit={handleTestSearch} style={{ display: 'flex', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <select
                value={searchAgentTarget}
                onChange={(e) => setSearchAgentTarget(e.target.value)}
                className="ref-input"
                style={{ width: '160px', fontSize: '0.82rem', padding: '0.65rem 0.75rem' }}
              >
                {agentOptions.map(a => (
                  <option key={a.id} value={a.id}>{a.label}</option>
                ))}
              </select>

              <input
                type="text"
                className="ref-input"
                style={{ flex: 1, fontSize: '0.86rem' }}
                placeholder="Test a query (e.g. 'What is the leave policy limit?')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <button type="submit" disabled={searching || !searchQuery.trim()} className="ref-btn" style={{ padding: '0.65rem 1.1rem' }}>
                <Search size={16} /> {searching ? 'Searching...' : 'Test RAG'}
              </button>
            </form>

            {searchResults && (
              <div style={{ background: 'var(--input-bg)', borderRadius: '14px', padding: '1rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                  RETRIEVED VECTOR CHUNKS ({searchResults.count} matches for {searchResults.agent_target.toUpperCase()} agent):
                </div>

                {searchResults.results.length === 0 ? (
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', italic: 'true' }}>
                    No vector matches found in knowledge base for this query.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {searchResults.results.map((res, i) => (
                      <div key={i} style={{ background: 'var(--bg-card)', padding: '0.75rem 0.9rem', borderRadius: '10px', border: '1px solid var(--border-subtle)', fontSize: '0.83rem', color: 'var(--text-main)', lineHeight: 1.45 }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary-accent)', marginRight: '0.4rem' }}>#{i + 1}</span>
                        {res}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default KnowledgeBaseView;
