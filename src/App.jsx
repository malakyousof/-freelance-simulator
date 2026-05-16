import { useState, useEffect } from 'react';
import Login from './components/Login';
import DomainScreen from './components/DomainScreen';
import SetupScreen from './components/SetupScreen';
import ChatScreen from './components/ChatScreen';
import ScoreScreen from './components/ScoreScreen';
import Analytics from './components/Analytics';
import './App.css';

function App() {
  const [userName, setUserName] = useState(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('domain');
  const [domain, setDomain] = useState(null);
  const [config, setConfig] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('current_user');
    if (savedUser) {
      setUserName(savedUser);
    }
  }, []);

  const handleLogin = (name) => {
    setUserName(name);
    localStorage.setItem('current_user', name);
  };

  const handleLogout = () => {
    setUserName(null);
    localStorage.removeItem('current_user');
    setCurrentScreen('domain');
    setDomain(null);
    setConfig(null);
    setResult(null);
  };

  const saveSessionData = (sessionData) => {
    if (!userName) return;
    
    const userStats = JSON.parse(localStorage.getItem(`user_stats_${userName}`) || '{}');
    if (!userStats.sessions) userStats.sessions = [];
    
    userStats.sessions.push({
      ...sessionData,
      timestamp: Date.now()
    });
    
    localStorage.setItem(`user_stats_${userName}`, JSON.stringify(userStats));
  };

  const handleSelectDomain = (selectedDomain) => {
    setDomain(selectedDomain);
    setCurrentScreen('setup');
  };

  const handleStart = (setupConfig) => {
    setConfig({ ...setupConfig, domain });
    setCurrentScreen('chat');
  };

  const handleComplete = (simulationResult) => {
    // Save session data
    saveSessionData({
      domain: config.domain,
      mode: config.mode,
      difficulty: config.difficulty,
      overallScore: simulationResult.score,
      scores: {
        technical: simulationResult.breakdown?.technical || 0,
        communication: simulationResult.breakdown?.communication || 0,
        completeness: simulationResult.breakdown?.completeness || 0,
        timeliness: simulationResult.breakdown?.timeliness || 0
      }
    });
    
    setResult(simulationResult);
    setCurrentScreen('score');
  };

  const handleRestart = () => {
    setDomain(null);
    setConfig(null);
    setResult(null);
    setCurrentScreen('domain');
  };

  const handleRetry = () => {
    setResult(null);
    setCurrentScreen('chat');
  };

  const handleBackToSetup = () => {
    setResult(null);
    setCurrentScreen('setup');
  };

  const handleBackToDomain = () => {
    setConfig(null);
    setResult(null);
    setDomain(null);
    setCurrentScreen('domain');
  };

  const handleResumeSession = (savedConfig) => {
    setConfig(savedConfig);
    setDomain(savedConfig.domain);
    setCurrentScreen('chat');
  };

  if (!userName) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <div className="app-header">
        <div className="app-header-content">
          <span className="app-user">Welcome, {userName}</span>
          <div className="app-header-actions">
            <button className="app-header-btn" onClick={() => setShowAnalytics(true)}>
              View Progress
            </button>
            <button className="app-header-btn secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {currentScreen === 'domain' && (
        <DomainScreen
          onSelectDomain={handleSelectDomain}
          onResumeSession={handleResumeSession}
        />
      )}

      {currentScreen === 'setup' && (
        <SetupScreen
          domain={domain}
          onStart={handleStart}
          onBack={handleBackToDomain}
        />
      )}

      {currentScreen === 'chat' && config && (
        <ChatScreen
          config={config}
          onComplete={handleComplete}
          onBack={handleBackToSetup}
        />
      )}

      {currentScreen === 'score' && result && (
        <ScoreScreen
          result={result}
          onRestart={handleRestart}
          onRetry={handleRetry}
        />
      )}

      {showAnalytics && (
        <Analytics
          userName={userName}
          onClose={() => setShowAnalytics(false)}
        />
      )}
    </div>
  );
}

export default App;
