import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [serverStatus, setServerStatus] = useState('checking');

  // Check server health on mount
  useEffect(() => {
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    try {
      const response = await axios.get('/api/health');
      setServerStatus('online');
    } catch (err) {
      setServerStatus('offline');
      console.error('Server health check failed:', err);
    }
  };

  const getPrediction = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post('/api/predict', {
        gameData: { timestamp: new Date() },
      });
      setPrediction(response.data.data);
    } catch (err) {
      setError(err.message);
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🛩️ Aviator Predictor</h1>
        <p>Machine Learning-Powered Game Predictions</p>
      </header>

      <div className="status-indicator">
        <span className={`status ${serverStatus}`}>
          Server: {serverStatus.toUpperCase()}
        </span>
      </div>

      <main className="App-main">
        <div className="predictor-card">
          <h2>Get Prediction</h2>
          
          <button 
            onClick={getPrediction} 
            disabled={loading || serverStatus === 'offline'}
            className="predict-btn"
          >
            {loading ? 'Generating...' : 'Generate Prediction'}
          </button>

          {error && (
            <div className="error-message">
              <p>Error: {error}</p>
            </div>
          )}

          {prediction && (
            <div className="prediction-result">
              <h3>Prediction Results</h3>
              <div className="result-item">
                <label>Predicted Multiplier:</label>
                <span className="result-value">{prediction.predictedMultiplier.toFixed(2)}x</span>
              </div>
              <div className="result-item">
                <label>Confidence:</label>
                <span className="result-value">{prediction.confidence.toFixed(1)}%</span>
              </div>
              <div className="result-item">
                <label>Timestamp:</label>
                <span className="result-value">{new Date(prediction.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          )}
        </div>

        <div className="info-card">
          <h3>About</h3>
          <p>
            This application uses machine learning to analyze game patterns 
            and generate predictions for the Aviator game. Results are based 
            on historical data and probability models.
          </p>
          <p className="disclaimer">
            <strong>Disclaimer:</strong> Predictions are for educational purposes only.
            Always play responsibly.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;