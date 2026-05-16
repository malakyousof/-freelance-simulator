import { useState, useRef } from 'react';
import './SetupScreen.css';

const DOMAIN_LABELS = {
  data_analytics: 'Data Analytics',
  web_development: 'Web Development',
  graphic_design: 'Graphic Design',
  content_writing: 'Content Writing',
  mobile_development: 'Mobile Development',
};

const MAX_DATASET_CHARS = 12000;

function SetupScreen({ domain, onStart, onBack }) {
  const [mode, setMode] = useState('');
  const [clientType, setClientType] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [datasetSource, setDatasetSource] = useState('link');
  const [customDataset, setCustomDataset] = useState('');
  const [datasetWarning, setDatasetWarning] = useState('');
  const fileInputRef = useRef(null);

  const isDataAnalytics = domain === 'data_analytics';

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.match(/\.(csv|tsv|txt|json)$/i)) {
      setDatasetWarning('Only CSV, TSV, TXT, or JSON files are supported.');
      return;
    }

    if (file.size > 200 * 1024) {
      setDatasetWarning('File is too large (max 200 KB). Try pasting a sample instead.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target.result;
      if (text.length > MAX_DATASET_CHARS) {
        setCustomDataset(text.slice(0, MAX_DATASET_CHARS));
        setDatasetWarning(`File was trimmed to ${MAX_DATASET_CHARS.toLocaleString()} characters to keep token usage reasonable.`);
      } else {
        setCustomDataset(text);
        setDatasetWarning('');
      }
    };
    reader.readAsText(file);
  };

  const handlePaste = (e) => {
    const text = e.target.value;
    if (text.length > MAX_DATASET_CHARS) {
      setDatasetWarning(`Trimmed to ${MAX_DATASET_CHARS.toLocaleString()} characters to keep token usage reasonable.`);
      setCustomDataset(text.slice(0, MAX_DATASET_CHARS));
    } else {
      setDatasetWarning('');
      setCustomDataset(text);
    }
  };

  const isCustomReady = datasetSource !== 'own' || customDataset.trim().length > 0;
  const isReadyToStart = mode && clientType && difficulty && isCustomReady;

  const handleStart = () => {
    if (!isReadyToStart) return;
    onStart({
      mode,
      clientType,
      difficulty,
      datasetSource,
      customDataset: datasetSource === 'own' ? customDataset.trim() : ''
    });
  };

  const domainLabel = DOMAIN_LABELS[domain] || domain;

  return (
    <div className="setup-screen">
      <div className="setup-container">
        <header className="setup-header">
          <button className="back-link" onClick={onBack}>← Back to domains</button>
          <div className="domain-pill">{domainLabel}</div>
          <h1>Session Configuration</h1>
          <p className="subtitle">Configure simulation parameters</p>
        </header>

        <div className="setup-content">
          <section className="setup-section">
            <h2>Mode</h2>
            <div className="option-grid">
              <button
                className={`option-card ${mode === 'freelancer' ? 'selected' : ''}`}
                onClick={() => setMode('freelancer')}
              >
                <h3>Freelancer</h3>
                <p>Independent contractor working with clients</p>
              </button>
              <button
                className={`option-card ${mode === 'job' ? 'selected' : ''}`}
                onClick={() => setMode('job')}
              >
                <h3>Employee</h3>
                <p>Team member reporting to a manager</p>
              </button>
            </div>
          </section>

          <section className="setup-section">
            <h2>Client Background</h2>
            <div className="option-grid">
              <button
                className={`option-card ${clientType === 'technical' ? 'selected' : ''}`}
                onClick={() => setClientType('technical')}
                disabled={!mode}
              >
                <h3>Technical</h3>
                <p>Familiar with technical concepts and terminology</p>
              </button>
              <button
                className={`option-card ${clientType === 'nonTechnical' ? 'selected' : ''}`}
                onClick={() => setClientType('nonTechnical')}
                disabled={!mode}
              >
                <h3>Non-Technical</h3>
                <p>Requires simplified explanations</p>
              </button>
            </div>
          </section>

          <section className="setup-section">
            <h2>Difficulty</h2>
            <div className="option-grid three-col">
              <button
                className={`option-card ${difficulty === 'easy' ? 'selected' : ''}`}
                onClick={() => setDifficulty('easy')}
                disabled={!clientType}
              >
                <h3>Easy</h3>
                <p>Clear requirements</p>
              </button>
              <button
                className={`option-card ${difficulty === 'medium' ? 'selected' : ''}`}
                onClick={() => setDifficulty('medium')}
                disabled={!clientType}
              >
                <h3>Medium</h3>
                <p>Moderate complexity</p>
              </button>
              <button
                className={`option-card ${difficulty === 'nightmare' ? 'selected' : ''}`}
                onClick={() => setDifficulty('nightmare')}
                disabled={!clientType}
              >
                <h3>Hard</h3>
                <p>Challenging scenarios</p>
              </button>
            </div>
          </section>

          {isDataAnalytics && (
            <section className="setup-section">
              <h2>Dataset</h2>
              <div className="option-grid three-col">
                <button
                  className={`option-card ${datasetSource === 'link' ? 'selected' : ''}`}
                  onClick={() => setDatasetSource('link')}
                >
                  <h3>Public URL</h3>
                  <p>Kaggle, UCI, or other source</p>
                </button>
                <button
                  className={`option-card ${datasetSource === 'generate' ? 'selected' : ''}`}
                  onClick={() => setDatasetSource('generate')}
                >
                  <h3>Generate</h3>
                  <p>AI-generated sample data</p>
                </button>
                <button
                  className={`option-card ${datasetSource === 'own' ? 'selected' : ''}`}
                  onClick={() => setDatasetSource('own')}
                >
                  <h3>Upload</h3>
                  <p>Provide your own data</p>
                </button>
              </div>

              {datasetSource === 'own' && (
                <div className="dataset-upload-area">
                  <div className="dataset-upload-buttons">
                    <button
                      className="upload-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Choose File
                    </button>
                    <span className="upload-or">or paste data</span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.tsv,.txt,.json"
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />
                  <textarea
                    className="dataset-paste-area"
                    placeholder="Paste CSV, JSON, or tabular data..."
                    value={customDataset}
                    onChange={handlePaste}
                    rows={8}
                  />
                  <div className="dataset-meta">
                    <span className={customDataset.length > MAX_DATASET_CHARS * 0.9 ? 'char-warn' : 'char-count'}>
                      {customDataset.length.toLocaleString()} / {MAX_DATASET_CHARS.toLocaleString()} chars
                    </span>
                    {!customDataset.trim() && (
                      <span className="dataset-required">Required to start</span>
                    )}
                  </div>
                  {datasetWarning && (
                    <p className="dataset-warning">{datasetWarning}</p>
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        <div className="setup-footer">
          <button
            className="start-button"
            onClick={handleStart}
            disabled={!isReadyToStart}
          >
            {isReadyToStart ? 'Start Session' : 'Complete Configuration'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SetupScreen;
