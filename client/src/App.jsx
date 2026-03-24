import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import './App.css';

const SUGGESTIONS = [
  { icon: '📜', text: 'What are my Fundamental Rights under the Indian Constitution?' },
  { icon: '🔍', text: 'Explain IPC sections for theft, robbery and their BNS equivalents.' },
  { icon: '📋', text: 'What is the step-by-step process to file an FIR in India?' },
  { icon: '🛡️', text: 'Explain the Consumer Protection Act 2019 and how to file a complaint.' },
  { icon: '🏠', text: 'What are the laws related to property registration and RERA in India?' },
  { icon: '📢', text: 'How do I file an RTI application? Explain the RTI Act 2005.' },
];

function TypingIndicator() {
  return (
    <div className="message bot">
      <div className="avatar bot">⚖️</div>
      <div className="typing-bubble">
        <span /><span /><span />
      </div>
    </div>
  );
}

function Message({ role, content }) {
  return (
    <div className={`message ${role}`}>
      <div className={`avatar ${role}`}>{role === 'bot' ? '⚖️' : '👤'}</div>
      <div className={`bubble ${role}`}>
        {role === 'bot' ? (
          <ReactMarkdown
            components={{
              h1: ({ children }) => <h3 className="md-heading">{children}</h3>,
              h2: ({ children }) => <h3 className="md-heading">{children}</h3>,
              h3: ({ children }) => <h3 className="md-heading">{children}</h3>,
              strong: ({ children }) => <strong className="md-strong">{children}</strong>,
              ul: ({ children }) => <ul className="md-list">{children}</ul>,
              ol: ({ children }) => <ol className="md-list">{children}</ol>,
              li: ({ children }) => <li className="md-li">{children}</li>,
              p: ({ children }) => <p className="md-p">{children}</p>,
              em: ({ children }) => <em className="md-em">{children}</em>,
            }}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const autoResize = () => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
    }
  };

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || isLoading) return;

    setInput('');
    setError(null);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    const newMessages = [...messages, { role: 'user', content: userText }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role === 'bot' ? 'assistant' : m.role, content: m.content }))
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Server error');

      setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
    } catch (err) {
      setError(err.message);
      setMessages(prev => [...prev, {
        role: 'bot',
        content: `❌ **Error:** ${err.message}\n\nMake sure the backend server is running on port 5000.`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const showWelcome = messages.length === 0;

  return (
    <div className="app">
      {/* Background glows */}
      <div className="bg-glow glow-1" />
      <div className="bg-glow glow-2" />

      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">⚖️</div>
          <div className="logo-text">
            <h1>Nyaya</h1>
            <span>Indian Law Assistant</span>
          </div>
        </div>
        <div className="header-badge">
          <div className="pulse-dot" />
          AI Powered
        </div>
      </header>

      {/* Chat area */}
      <div className="chat-wrapper">
        <div className="chat-messages">
          {showWelcome ? (
            <div className="welcome">
              <div className="welcome-emblem">🏛️</div>
              <h2>Your Indian Law Guide</h2>
              <p>
                Ask me anything about Indian laws — Constitution, IPC/BNS, RTI,
                Consumer Rights, Property Law, Family Law, Labour Law, and more.
              </p>
              <div className="suggestion-grid">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    className="suggestion-chip"
                    onClick={() => sendMessage(s.text)}
                  >
                    <span className="chip-icon">{s.icon}</span>
                    {s.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((m, i) => (
                <Message key={i} role={m.role} content={m.content} />
              ))}
              {isLoading && <TypingIndicator />}
            </>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <div className="input-area">
          <div className="disclaimer">
            ⚠️ For informational purposes only. Not a substitute for professional legal advice.
          </div>
          <div className="input-box">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => { setInput(e.target.value); autoResize(); }}
              onKeyDown={handleKeyDown}
              placeholder="Ask about any Indian law, act, section, or legal procedure…"
              rows={1}
              maxLength={2000}
              disabled={isLoading}
            />
            <button
              className="send-btn"
              onClick={() => sendMessage()}
              disabled={isLoading || !input.trim()}
              title="Send"
            >
              <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
            </button>
          </div>
          <div className="input-hint">Enter to send · Shift+Enter for new line</div>
        </div>
      </div>
    </div>
  );
}
