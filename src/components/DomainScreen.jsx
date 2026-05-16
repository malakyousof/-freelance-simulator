import { useState, useEffect } from 'react';
import About from './About';
import './DomainScreen.css';
import './About.css';

const DOMAINS = [
  { id: 'data_analytics',     label: 'Data Analytics',     description: 'Analyze datasets and deliver insights', tags: ['Python', 'SQL', 'Tableau'], color: '#2f81f7' },
  { id: 'web_development',    label: 'Web Development',    description: 'Build web applications and APIs', tags: ['React', 'Node.js', 'REST'], color: '#3fb950' },
  { id: 'graphic_design',     label: 'Graphic Design',     description: 'Create UI/UX designs and brand assets', tags: ['Figma', 'UI/UX', 'Branding'], color: '#d29922' },
  { id: 'content_writing',    label: 'Content Writing',    description: 'Write technical documentation and copy', tags: ['Technical Writing', 'SEO', 'Documentation'], color: '#8957e5' },
  { id: 'mobile_development', label: 'Mobile Development', description: 'Develop iOS and Android applications', tags: ['React Native', 'Swift', 'Kotlin'], color: '#f85149' },
];


function timeAgo(ts) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function DomainScreen({ onSelectDomain, onResumeSession }) {
  const [lastSession, setLastSession] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('fss_last_session');
      if (!raw) return;
      const pointer = JSON.parse(raw);
      // Discard if older than 7 days
      if (Date.now() - pointer.savedAt > 7 * 24 * 60 * 60 * 1000) {
        localStorage.removeItem('fss_last_session');
        return;
      }
      // Verify the actual session data still exists
      const sessionRaw = localStorage.getItem(pointer.key);
      if (!sessionRaw) { localStorage.removeItem('fss_last_session'); return; }
      setLastSession(pointer);
    } catch (_) {}
  }, []);

  const handleDismiss = (e) => {
    e.stopPropagation();
    localStorage.removeItem('fss_last_session');
    if (lastSession?.key) localStorage.removeItem(lastSession.key);
    setLastSession(null);
  };

  return (
    <div className="domain-screen">
      <div className="domain-container">
        <header className="domain-header">
          <h1>Select Practice Domain</h1>
          <p className="domain-subtitle">
            Choose a field to practice client communication and project delivery
          </p>
        </header>

        {lastSession && (
          <div className="last-session-card" onClick={() => onResumeSession(lastSession.config)}>
            <div className="last-session-left">
              <div className="last-session-label">
                <span className="last-session-pulse" />
                Continue last session
              </div>
              <div className="last-session-title">
                {lastSession.projectTitle}
              </div>
              <p className="last-session-desc">
                {lastSession.projectDescription
                  ? lastSession.projectDescription.slice(0, 120) + (lastSession.projectDescription.length > 120 ? '…' : '')
                  : 'No description saved.'}
              </p>
              <div className="last-session-meta">
                <span>{lastSession.config?.domain?.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}</span>
                <span>·</span>
                <span className="capitalize">{lastSession.config?.mode}</span>
                <span>·</span>
                <span className="capitalize">{lastSession.config?.difficulty}</span>
                <span>·</span>
                <span>Turn {lastSession.turnCount} of 10</span>
                <span>·</span>
                <span>{timeAgo(lastSession.savedAt)}</span>
              </div>
            </div>
            <div className="last-session-right">
              <div className="last-session-progress">
                <div
                  className="last-session-progress-fill"
                  style={{ width: `${(lastSession.turnCount / 10) * 100}%` }}
                />
              </div>
              <div className="last-session-actions">
                <button className="last-session-resume">Resume →</button>
                <button className="last-session-dismiss" onClick={handleDismiss}>Discard</button>
              </div>
            </div>
          </div>
        )}

        <div className="domain-grid">
          {DOMAINS.map((domain) => (
            <button
              key={domain.id}
              className="domain-card"
              onClick={() => onSelectDomain(domain.id)}
              style={{ '--domain-color': domain.color }}
            >
              <div className="domain-card-body">
                <h2 className="domain-card-title">{domain.label}</h2>
                <p className="domain-card-desc">{domain.description}</p>
                <div className="domain-tags">
                  {domain.tags.map((tag) => (
                    <span key={tag} className="domain-tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="domain-card-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>
      <About />
    </div>
  );
}

export default DomainScreen;
