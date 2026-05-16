import { useState, useEffect } from 'react';
import './ScoreScreen.css';

function ScoreScreen({ result, onRestart, onRetry }) {
  const [breakdown, setBreakdown] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Use breakdown from API response
    if (result.breakdown) {
      setBreakdown(result.breakdown);
    }

    // Show details after animation
    setTimeout(() => setShowDetails(true), 1000);
  }, [result]);

  const getScoreGrade = (score) => {
    if (score >= 90) return { grade: 'A+', color: '#10b981', label: 'Outstanding' };
    if (score >= 80) return { grade: 'A', color: '#10b981', label: 'Excellent' };
    if (score >= 70) return { grade: 'B', color: '#3b82f6', label: 'Good' };
    if (score >= 60) return { grade: 'C', color: '#f59e0b', label: 'Satisfactory' };
    if (score >= 50) return { grade: 'D', color: '#ef4444', label: 'Needs Improvement' };
    return { grade: 'F', color: '#dc2626', label: 'Unsatisfactory' };
  };

  const scoreInfo = getScoreGrade(result.score);

  return (
    <div className="score-screen">
      <div className="score-container">
        <header className="score-header">
          <h1>Session Complete</h1>
          <p className="subtitle">Performance evaluation</p>
        </header>

        <div className="score-main">
          <div className="score-circle-container">
            <svg className="score-circle" viewBox="0 0 200 200">
              <circle
                className="score-circle-bg"
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="rgba(100, 116, 139, 0.2)"
                strokeWidth="12"
              />
              <circle
                className="score-circle-progress"
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke={scoreInfo.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${(result.score / 100) * 565.48} 565.48`}
                transform="rotate(-90 100 100)"
              />
            </svg>
            <div className="score-value">
              <div className="score-number">{result.score}</div>
              <div className="score-grade" style={{ color: scoreInfo.color }}>
                {scoreInfo.grade}
              </div>
              <div className="score-label">{scoreInfo.label}</div>
            </div>
          </div>

          <div className="feedback-card">
            <h3>Feedback</h3>
            <p>{result.feedback}</p>
          </div>
        </div>

        {showDetails && breakdown && (
          <div className="breakdown-section">
            <h2>Performance Breakdown</h2>
            <div className="breakdown-grid">
              <div className="breakdown-item">
                <div className="breakdown-header">
                  <span className="breakdown-title">Technical Skills</span>
                </div>
                <div className="breakdown-bar">
                  <div 
                    className="breakdown-fill"
                    style={{ width: `${breakdown.technical}%` }}
                  />
                </div>
                <div className="breakdown-value">{breakdown.technical}%</div>
              </div>

              <div className="breakdown-item">
                <div className="breakdown-header">
                  <span className="breakdown-title">Communication</span>
                </div>
                <div className="breakdown-bar">
                  <div 
                    className="breakdown-fill"
                    style={{ width: `${breakdown.communication}%` }}
                  />
                </div>
                <div className="breakdown-value">{breakdown.communication}%</div>
              </div>

              <div className="breakdown-item">
                <div className="breakdown-header">
                  <span className="breakdown-title">Completeness</span>
                </div>
                <div className="breakdown-bar">
                  <div 
                    className="breakdown-fill"
                    style={{ width: `${breakdown.completeness}%` }}
                  />
                </div>
                <div className="breakdown-value">{breakdown.completeness}%</div>
              </div>

              <div className="breakdown-item">
                <div className="breakdown-header">
                  <span className="breakdown-title">Timeliness</span>
                </div>
                <div className="breakdown-bar">
                  <div 
                    className="breakdown-fill"
                    style={{ width: `${breakdown.timeliness}%` }}
                  />
                </div>
                <div className="breakdown-value">{breakdown.timeliness}%</div>
              </div>
            </div>
          </div>
        )}

        <div className="project-summary">
          <h3>Project Summary</h3>
          <div className="summary-content">
            <div className="summary-item">
              <strong>Project:</strong>
              <span>{result.projectBrief.title}</span>
            </div>
            <div className="summary-item">
              <strong>Difficulty:</strong>
              <span className="capitalize">{result.projectBrief.difficulty}</span>
            </div>
            <div className="summary-item">
              <strong>Client Type:</strong>
              <span className="capitalize">
                {result.projectBrief.clientType === 'nonTechnical' ? 'Non-Technical' : 'Technical'}
              </span>
            </div>
          </div>
        </div>

        <div className="score-actions" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button
            className="restart-button"
            onClick={onRetry}
            style={{
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: '600',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1f6feb'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2f81f7'}
          >
            Retry Session
          </button>
          <button
            className="restart-button"
            onClick={onRestart}
            style={{
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: '600',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#2ea043'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#3fb950'}
          >
            New Session
          </button>
        </div>
      </div>
    </div>
  );
}

export default ScoreScreen;
