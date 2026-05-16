import { useState, useEffect, useRef } from 'react';
import { startSimulation, sendMessage, getScore } from '../utils/mockApi';
import './ChatScreen.css';

const MAX_TURNS = 10;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ATTACHMENT_CHARS = 8000;

function sessionKey(config) {
  return `fss_${config.domain}_${config.mode}_${config.clientType}_${config.difficulty}`;
}
function saveSession(config, state) {
  try {
    const payload = { ...state, savedAt: Date.now() };
    localStorage.setItem(sessionKey(config), JSON.stringify(payload));
    // Also write a pointer so the domain screen can find it
    const pointer = {
      key: sessionKey(config),
      config,
      projectTitle: state.projectBrief?.title || 'Untitled project',
      projectDescription: state.projectBrief?.description || '',
      turnCount: state.turnCount || 0,
      savedAt: Date.now(),
    };
    localStorage.setItem('fss_last_session', JSON.stringify(pointer));
  } catch (_) {}
}
function loadSession(config) {
  try {
    const raw = localStorage.getItem(sessionKey(config));
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (Date.now() - s.savedAt > SESSION_TTL_MS) { localStorage.removeItem(sessionKey(config)); return null; }
    return s;
  } catch (_) { return null; }
}
function clearSession(config) {
  try {
    localStorage.removeItem(sessionKey(config));
    localStorage.removeItem('fss_last_session');
  } catch (_) {}
}

function ChatScreen({ config, onComplete, onBack }) {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [projectBrief, setProjectBrief] = useState(null);
  const [isConversationEnded, setIsConversationEnded] = useState(false);
  const [turnCount, setTurnCount] = useState(0);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [error, setError] = useState(null);
  const [restored, setRestored] = useState(false);
  const [attachment, setAttachment] = useState(null); // { name, content }
  const [attachWarning, setAttachWarning] = useState('');
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom(); }, [messages]);

  // Persist session
  useEffect(() => {
    if (messages.length > 0 && projectBrief && !isConversationEnded) {
      saveSession(config, { messages, conversationHistory, projectBrief, turnCount });
    }
  }, [messages, conversationHistory, turnCount]);

  useEffect(() => {
    const saved = loadSession(config);
    if (saved?.messages?.length > 0 && saved?.projectBrief) {
      setMessages(saved.messages);
      setConversationHistory(saved.conversationHistory || []);
      setProjectBrief(saved.projectBrief);
      setTurnCount(saved.turnCount || 0);
      setIsLoading(false);
      setRestored(true);
      return;
    }
    loadBriefFresh();
  }, [config]);

  const loadBriefFresh = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await startSimulation(
        config.mode, config.clientType, config.difficulty,
        config.domain, config.datasetSource || 'link', config.customDataset || ''
      );
      setProjectBrief(response.data);
      const greeting = config.clientType === 'technical'
        ? 'Hello! I have a project that requires your expertise. Here are the details:'
        : 'Hi there! Thanks for taking on this project. Let me explain what I need:';
      setMessages([
        { type: 'ai', content: greeting, timestamp: new Date().toISOString() },
        { type: 'brief', content: response.data, timestamp: new Date().toISOString() }
      ]);
      setConversationHistory([{ sender: 'client', text: greeting }]);
    } catch (err) {
      setError(err.message || 'Failed to load project brief. Please ensure the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileAttach = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';

    if (file.size > 500 * 1024) {
      setAttachWarning('File too large (max 500 KB). Try a smaller export or sample.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      let content = ev.target.result;
      let trimmed = false;
      if (typeof content === 'string' && content.length > MAX_ATTACHMENT_CHARS) {
        content = content.slice(0, MAX_ATTACHMENT_CHARS);
        trimmed = true;
      }
      setAttachment({ name: file.name, content });
      setAttachWarning(trimmed ? `File trimmed to ${MAX_ATTACHMENT_CHARS.toLocaleString()} chars to limit token usage.` : '');
    };
    reader.onerror = () => setAttachWarning('Could not read file.');

    if (file.type.startsWith('image/')) {
      setAttachWarning('Images cannot be read as text. Try exporting your analysis as CSV or TXT.');
      return;
    }
    reader.readAsText(file);
  };

  const endConversation = async (reason, finalHistory, currentProjectBrief) => {
    setIsConversationEnded(true);
    clearSession(config);

    const endMessages = {
      delivery_detected: "Work received. Evaluating your performance...",
      rudeness_detected: 'Session ended due to unprofessional conduct. Scoring...',
      time_expired: "Time limit reached. Evaluating your performance...",
    };
    setMessages(prev => [...prev, {
      type: 'system',
      content: endMessages[reason] || 'Conversation ended. Scoring...',
      timestamp: new Date().toISOString()
    }]);
    setIsLoading(true);

    try {
      const scoreResponse = await getScore(
        config.mode, config.clientType, config.difficulty,
        finalHistory, currentProjectBrief, config.domain
      );
      setTimeout(() => {
        onComplete({
          score: scoreResponse.data.score,
          feedback: scoreResponse.data.feedback,
          breakdown: scoreResponse.data.breakdown,
          endReason: reason,
          projectBrief: { ...currentProjectBrief, difficulty: config.difficulty, clientType: config.clientType }
        });
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to calculate score.');
      setIsConversationEnded(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if ((!userInput.trim() && !attachment) || isConversationEnded || isLoading) return;

    const currentInput = userInput.trim();
    const currentAttachment = attachment;
    setUserInput('');
    setAttachment(null);
    setAttachWarning('');
    setError(null);

    setMessages(prev => [...prev, {
      type: 'user',
      content: currentInput || `Attachment: ${currentAttachment?.name}`,
      attachment: currentAttachment ? { name: currentAttachment.name } : null,
      timestamp: new Date().toISOString()
    }]);
    setIsLoading(true);

    const updatedHistory = [
      ...conversationHistory,
      { sender: 'user', text: currentInput || `[Submitted file: ${currentAttachment?.name}]` }
    ];
    setConversationHistory(updatedHistory);

    try {
      const newTurnCount = turnCount + 1;
      const response = await sendMessage(
        config.mode, config.clientType, config.difficulty,
        updatedHistory, currentInput, config.domain,
        currentAttachment ? { name: currentAttachment.name, content: currentAttachment.content } : null,
        newTurnCount
      );

      const finalHistory = [
        ...updatedHistory,
        { sender: 'client', text: response.data.aiReaction }
      ];
      setMessages(prev => [...prev, {
        type: 'ai',
        content: response.data.aiReaction,
        timestamp: new Date().toISOString()
      }]);
      setConversationHistory(finalHistory);
      setTurnCount(newTurnCount);

      const shouldEnd = response.data.should_end || newTurnCount >= MAX_TURNS;
      if (shouldEnd) {
        const reason = response.data.end_reason || (newTurnCount >= MAX_TURNS ? 'time_expired' : null);
        await endConversation(reason, finalHistory, projectBrief);
      }
    } catch (err) {
      setError(err.message || 'Failed to send. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartFresh = () => {
    clearSession(config);
    setRestored(false);
    setMessages([]);
    setConversationHistory([]);
    setProjectBrief(null);
    setTurnCount(0);
    setIsConversationEnded(false);
    setAttachment(null);
    loadBriefFresh();
  };

  const getDifficultyColor = (d) =>
    ({ easy: '#10b981', medium: '#f59e0b', nightmare: '#ef4444' }[d] || '#6b7280');

  const turnsLeft = MAX_TURNS - turnCount;
  const canSend = (userInput.trim() || attachment) && !isLoading && !isConversationEnded;

  return (
    <div className="chat-screen">
      <div className="chat-container">
        <header className="chat-header">
          <div className="header-info">
            <h2>{config.mode === 'freelancer' ? 'Freelance Project' : 'Job Assignment'}</h2>
            <div className="header-badges">
              <span className="badge">
                {config.domain?.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </span>
              <span className="badge">
                {config.clientType === 'technical' ? 'Technical Client' : 'Non-Technical Client'}
              </span>
              <span className="badge difficulty-badge" style={{ backgroundColor: getDifficultyColor(config.difficulty) }}>
                {config.difficulty.charAt(0).toUpperCase() + config.difficulty.slice(1)}
              </span>
              {turnCount > 0 && (
                <span className="badge" style={{ backgroundColor: turnsLeft <= 2 ? '#ef4444' : '#6b7280' }}>
                  {turnsLeft} turn{turnsLeft !== 1 ? 's' : ''} left
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onBack}
            style={{ padding: '0.5rem 1rem', backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '0.5rem', color: 'white', cursor: 'pointer', fontSize: '0.875rem' }}
          >
            ← Back
          </button>
        </header>

        {restored && (
          <div className="restore-banner">
            <span>Session restored from previous state</span>
            <button onClick={handleStartFresh} className="restore-fresh-btn">Start new</button>
          </div>
        )}

        {error && (
          <div className="error-banner">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div className="messages-container">
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.type}`}>
              {message.type === 'brief' ? (
                <div className="brief-card">
                  <h3>{message.content.title}</h3>
                  <div className="brief-section">
                    <strong>Description:</strong>
                    <p>{message.content.description}</p>
                  </div>
                  <div className="brief-section">
                    <strong>Dataset:</strong>
                    <code style={{ wordBreak: 'break-all' }}>{message.content.dataset}</code>
                  </div>
                  <div className="brief-section">
                    <strong>Deliverables:</strong>
                    <ul>{message.content.deliverables?.map((item, i) => <li key={i}>{item}</li>)}</ul>
                  </div>
                  <div className="brief-section">
                    <strong>Expected Time:</strong>
                    <span className="time-badge">{message.content.expectedTime}</span>
                  </div>
                </div>
              ) : message.type === 'system' ? (
                <div className="system-message">{message.content}</div>
              ) : (
                <div className="message-bubble">
                  {message.attachment && (
                    <div className="message-attachment-badge">
                      {message.attachment.name}
                    </div>
                  )}
                  {message.content && (
                    <div className="message-content">{message.content}</div>
                  )}
                  <div className="message-time">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="message ai">
              <div className="message-bubble loading">
                <div className="typing-indicator">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="input-container" onSubmit={handleSubmit}>
          {attachment && (
            <div className="attachment-preview">
              <span className="attachment-preview-name">{attachment.name}</span>
              <button
                type="button"
                className="attachment-remove"
                onClick={() => { setAttachment(null); setAttachWarning(''); }}
              >×</button>
            </div>
          )}
          {attachWarning && <p className="attach-warning">{attachWarning}</p>}

          <textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder={
              isConversationEnded
                ? 'Conversation ended...'
                : attachment
                  ? 'Add a message with your file (optional)...'
                  : `Reply to client... (${turnsLeft} turn${turnsLeft !== 1 ? 's' : ''} left)`
            }
            disabled={isLoading || isConversationEnded}
            rows={3}
          />

          <div className="input-actions">
            <button
              type="button"
              className="attach-btn"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading || isConversationEnded}
              title="Attach file"
            >
              Attach File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json,.txt,.tsv,.xlsx,.md,.py,.sql,.r"
              style={{ display: 'none' }}
              onChange={handleFileAttach}
            />
            <button
              type="submit"
              disabled={!canSend}
              className="submit-button"
              style={{ flex: 1 }}
            >
              {isConversationEnded ? 'Complete' : attachment && !userInput.trim() ? 'Submit' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChatScreen;
