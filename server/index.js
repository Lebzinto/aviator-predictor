const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Prediction endpoint (placeholder)
app.post('/api/predict', (req, res) => {
  try {
    const { gameData } = req.body;
    
    if (!gameData) {
      return res.status(400).json({ error: 'gameData is required' });
    }

    // Placeholder prediction logic
    const prediction = {
      predictedMultiplier: Math.random() * 10 + 1,
      confidence: Math.random() * 100,
      timestamp: new Date(),
    };

    res.json({
      success: true,
      data: prediction,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Game history endpoint (placeholder)
app.get('/api/history', (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'No history data available yet',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});