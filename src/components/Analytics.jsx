import { useState, useEffect } from 'react';
import './Analytics.css';

function Analytics({ userName, onClose }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Load user stats from localStorage
    const userStats = JSON.parse(localStorage.getItem(`user_stats_${userName}`) || '{}');
    
    const sessions = userStats.sessions || [];
    const totalSessions = sessions.length;
    
    if (totalSessions === 0) {
      setStats({
        totalSessions: 0,
        avgScore: 0,
        strengths: [],
        improvements: [],
        domains: {}
      });
      return;
    }

    // Calculate averages
    const avgTechnical = sessions.reduce((sum, s) => sum + (s.scores?.technical || 0), 0) / totalSessions;
    const avgCommunication = sessions.reduce((sum, s) => sum + (s.scores?.communication || 0), 0) / totalSessions;
    const avgCompleteness = sessions.reduce((sum, s) => sum + (s.scores?.completeness || 0), 0) / totalSessions;
    const avgTimeliness = sessions.reduce((sum, s) => sum + (s.scores?.timeliness || 0), 0) / totalSessions;
    const avgScore = (avgTechnical + avgCommunication + avgCompleteness + avgTimeliness) / 4;

    // Identify strengths and areas for improvement
    const categories = [
      { name: 'Technical Skills', score: avgTechnical },
      { name: 'Communication', score: avgCommunication },
      { name: 'Completeness', score: avgCompleteness },
      { name: 'Timeliness', score: avgTimeliness }
    ];

    const sorted = [...categories].sort((a, b) => b.score - a.score);
    const strengths = sorted.slice(0, 2).filter(c => c.score >= 70);
    const improvements = sorted.slice(-2).filter(c => c.score < 70);

    // Domain breakdown
    const domains = {};
    sessions.forEach(s => {
      if (!domains[s.domain]) {
        domains[s.domain] = { count: 0, avgScore: 0 };
      }
      domains[s.domain].count++;
      domains[s.domain].avgScore += s.overallScore || 0;
    });
    
    Object.keys(domains).forEach(d => {
      domains[d].avgScore = Math.round(domains[d].avgScore / domains[d].count);
    });

    setStats({
      totalSessions,
      avgScore: Math.round(avgScore),
      avgTechnical: Math.round(avgTechnical),
      avgCommunication: Math.round(avgCommunication),
      avgCompleteness: Math.round(avgCompleteness),
      avgTimeliness: Math.round(avgTimeliness),
      strengths,
      improvements,
      domains
    });
  }, [userName]);

  if (!stats) return null;

  return (
    <div className="analytics-overlay" onClick={onClose}>
      <div className="analytics-modal" onClick={(e) => e.stopPropagation()}>
        <div className="analytics-header">
          <div>
            <h2>Your Progress</h2>
            <p className="analytics-user">{userName}</p>
          </div>
          <button className="analytics-close" onClick={onClose}>×</button>
        </div>

        <div className="analytics-content">
          {stats.totalSessions === 0 ? (
            <div className="analytics-empty">
              <p>No sessions completed yet. Start practicing to see your progress!</p>
            </div>
          ) : (
            <>
              <div className="analytics-overview">
                <div className="analytics-stat-card">
                  <div className="stat-value">{stats.totalSessions}</div>
                  <div className="stat-label">Sessions Completed</div>
                </div>
                <div className="analytics-stat-card">
                  <div className="stat-value">{stats.avgScore}%</div>
                  <div className="stat-label">Average Score</div>
                </div>
              </div>

              <div className="analytics-section">
                <h3>Performance Breakdown</h3>
                <div className="analytics-bars">
                  <div className="analytics-bar-item">
                    <div className="bar-label">
                      <span>Technical Skills</span>
                      <span>{stats.avgTechnical}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${stats.avgTechnical}%` }} />
                    </div>
                  </div>
                  <div className="analytics-bar-item">
                    <div className="bar-label">
                      <span>Communication</span>
                      <span>{stats.avgCommunication}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${stats.avgCommunication}%` }} />
                    </div>
                  </div>
                  <div className="analytics-bar-item">
                    <div className="bar-label">
                      <span>Completeness</span>
                      <span>{stats.avgCompleteness}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${stats.avgCompleteness}%` }} />
                    </div>
                  </div>
                  <div className="analytics-bar-item">
                    <div className="bar-label">
                      <span>Timeliness</span>
                      <span>{stats.avgTimeliness}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${stats.avgTimeliness}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {stats.strengths.length > 0 && (
                <div className="analytics-section">
                  <h3>Your Strengths</h3>
                  <div className="analytics-tags">
                    {stats.strengths.map(s => (
                      <span key={s.name} className="analytics-tag strength">{s.name}</span>
                    ))}
                  </div>
                </div>
              )}

              {stats.improvements.length > 0 && (
                <div className="analytics-section">
                  <h3>Areas to Improve</h3>
                  <div className="analytics-tags">
                    {stats.improvements.map(s => (
                      <span key={s.name} className="analytics-tag improvement">{s.name}</span>
                    ))}
                  </div>
                </div>
              )}

              {Object.keys(stats.domains).length > 0 && (
                <div className="analytics-section">
                  <h3>Domain Performance</h3>
                  <div className="analytics-domains">
                    {Object.entries(stats.domains).map(([domain, data]) => (
                      <div key={domain} className="domain-stat">
                        <span className="domain-name">
                          {domain.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                        </span>
                        <span className="domain-count">{data.count} sessions</span>
                        <span className="domain-score">{data.avgScore}% avg</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;

// Made with Bob
