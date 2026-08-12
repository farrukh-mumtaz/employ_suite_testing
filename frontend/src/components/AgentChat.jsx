import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, Bot, RefreshCw, Sparkles } from 'lucide-react';
import StructuredState from './StructuredState';

const AgentChat = ({ 
  title, 
  subtitle, 
  icon: Icon = Bot, 
  badge = 'AI Agent', 
  sampleQuestions = [], 
  onSendMessage, 
  allowSystemPrompt = false 
}) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hello! I am your **${title}**. How can I assist you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend = input) => {
    const query = textToSend.trim();
    if (!query || loading) return;

    const userMsg = {
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await onSendMessage(query, systemPrompt);

      let content = '';
      let structuredData = null;
      let routedAgent = null;

      if (response.agent) {
        routedAgent = response.agent;
        if (response.agent === 'hr' && response.hr) {
          content = response.hr.agent_response;
          structuredData = response.hr;
        } else if (response.agent === 'support' && response.support) {
          content = response.support.agent_response;
          structuredData = response.support;
        }
      } else if (response.agent_response) {
        content = response.agent_response;
        structuredData = response;
      } else if (response.response) {
        content = response.response;
        structuredData = response;
      } else {
        content = typeof response === 'string' ? response : JSON.stringify(response);
      }

      const assistantMsg = {
        role: 'assistant',
        content,
        structuredData,
        routedAgent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Agent chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `⚠️ **Error encountered:** ${err.response?.data?.detail || err.message || 'Failed to connect to agent backend.'}`,
          isError: true,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.25rem' }}>
      {/* Header card */}
      <div className="ref-card" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--primary-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF'
          }}>
            <Icon size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>{title}</h2>
              <span className="ref-pill badge-blue" style={{ padding: '0.2rem 0.55rem', fontSize: '0.7rem' }}>{badge}</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{subtitle}</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([{ role: 'assistant', content: `Session reset. Ready for new questions!`, timestamp: new Date().toLocaleTimeString() }])}
          className="ref-btn ref-btn-secondary"
          style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
        >
          <RefreshCw size={14} /> Clear Chat
        </button>
      </div>

      {allowSystemPrompt && (
        <div className="ref-card" style={{ padding: '0.85rem 1.25rem' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
            System Persona / Instructions Override (Optional):
          </label>
          <input
            type="text"
            className="ref-input"
            style={{ width: '100%', fontSize: '0.85rem', padding: '0.5rem 0.85rem' }}
            placeholder="e.g. You are an aggressive sales executive pitching AI tools..."
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
          />
        </div>
      )}

      {/* Chat Messages Container */}
      <div 
        className="ref-card" 
        style={{
          flex: 1,
          padding: '1.25rem',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          minHeight: '380px',
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)' }}>
                {msg.role === 'user' ? 'You' : title}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{msg.timestamp}</span>
              {msg.routedAgent && (
                <span className="ref-pill badge-green" style={{ fontSize: '0.65rem' }}>
                  Routed to {msg.routedAgent.toUpperCase()} Agent
                </span>
              )}
            </div>

            <div
              style={{
                maxWidth: '85%',
                padding: '0.9rem 1.25rem',
                borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: msg.role === 'user'
                  ? 'var(--primary-accent)'
                  : msg.isError
                  ? 'rgba(239, 68, 68, 0.12)'
                  : 'var(--pill-bg)',
                border: msg.role === 'user'
                  ? 'none'
                  : msg.isError
                  ? '1px solid rgba(239, 68, 68, 0.25)'
                  : '1px solid var(--border-color)',
                color: msg.role === 'user' ? '#FFFFFF' : msg.isError ? 'var(--rose-accent)' : 'var(--text-main)',
                fontSize: '0.92rem',
                lineHeight: 1.5,
              }}
            >
              <ReactMarkdown>{msg.content}</ReactMarkdown>
              {msg.structuredData && <StructuredState data={msg.structuredData} />}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', color: 'var(--text-muted)' }}>
            <div style={{
              width: '18px',
              height: '18px',
              border: '2px solid var(--border-color)',
              borderTopColor: 'var(--primary-accent)',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
            <span style={{ fontSize: '0.85rem' }}>Agent thinking and generating graph output...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {sampleQuestions.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sparkles size={12} color="var(--primary-accent)" /> Quick Suggestions:
          </span>
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="ref-btn ref-btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem', borderRadius: '20px' }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input box */}
      <div className="ref-card" style={{ padding: '0.75rem 1rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <input
          type="text"
          className="ref-input"
          style={{ flex: 1, border: 'none', background: 'transparent' }}
          placeholder={`Ask ${title}...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="ref-btn"
          style={{
            padding: '0.65rem 1.25rem',
            opacity: loading || !input.trim() ? 0.5 : 1,
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer'
          }}
        >
          <Send size={16} /> Send
        </button>
      </div>
    </div>
  );
};

export default AgentChat;
