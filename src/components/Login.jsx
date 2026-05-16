import { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div className="login-screen">
      <div className="login-container">
        <div className="login-card">
          <h1>Welcome</h1>
          <p className="login-subtitle">Enter your name to start practicing</p>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="login-input"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              maxLength={50}
            />
            <button 
              type="submit" 
              className="login-button"
              disabled={!name.trim()}
            >
              Continue
            </button>
          </form>
          <p className="login-note">
            Your progress will be saved locally on this device
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

// Made with Bob
