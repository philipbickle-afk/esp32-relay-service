const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Target Replit HTTPS endpoint
const REPLIT_ENDPOINT = 'https://temp-sense-fd.replit.app/upload';

// Parse JSON bodies
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.send('ESP32 HTTP→HTTPS Relay Service Running ✓');
});

// Relay endpoint - accepts HTTP, forwards to HTTPS
app.post('/upload', async (req, res) => {
  try {
    console.log('📨 Received upload from ESP32:', {
      timestamp: new Date().toISOString(),
      esp32_id: req.body.esp32_id,
      dataSize: JSON.stringify(req.body).length
    });

    // Forward to Replit HTTPS endpoint
    const response = await axios.post(REPLIT_ENDPOINT, req.body, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });

    console.log('✅ Successfully forwarded to Replit:', response.status);
    
    // Return Replit's response to ESP32
    res.status(response.status).json(response.data);
    
  } catch (error) {
    console.error('❌ Relay error:', error.message);
    
    if (error.response) {
      // Replit returned an error
      res.status(error.response.status).json(error.response.data);
    } else {
      // Network or other error
      res.status(500).json({ 
        status: 'error', 
        message: 'Relay service error: ' + error.message 
      });
    }
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 HTTP→HTTPS Relay listening on port ${PORT}`);
  console.log(`📍 Relay endpoint: http://0.0.0.0:${PORT}/upload`);
  console.log(`🎯 Target: ${REPLIT_ENDPOINT}`);
});
