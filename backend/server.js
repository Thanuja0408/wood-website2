const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security and middleware
app.use(cors({
  origin: '*', // Configure to specific domain in production
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Static uploads serving
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection with graceful fallback
const MONGODB_URI = process.env.MONGODB_URI;
if (MONGODB_URI && !MONGODB_URI.includes('<username>')) {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB successfully'))
    .catch(err => {
      console.warn('⚠️ MongoDB connection failed. Running with in-memory JSON data store:', err.message);
    });
} else {
  console.log('ℹ️ No external MongoDB URI configured. Running in standalone in-memory mode.');
}

// API Routes
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/quotes', require('./routes/quoteRoutes'));
app.use('/api/custom-requests', require('./routes/customRequestRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/site-data', require('./routes/siteDataRoutes'));

// Public materials and portfolio endpoints
const { sampleMaterials, sampleProjects } = require('./data/seedProducts');

app.get('/api/materials', (req, res) => {
  res.json({ success: true, count: sampleMaterials.length, data: sampleMaterials });
});

app.get('/api/projects', (req, res) => {
  res.json({ success: true, count: sampleProjects.length, data: sampleProjects });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'TimberCraft Woodwork API',
    database: mongoose.connection.readyState === 1 ? 'MongoDB Atlas' : 'In-Memory Repository',
    version: '1.0.0'
  });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error occurred'
  });
});

// Start Server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🌲 TimberCraft Backend Server running at http://localhost:${PORT}`);
    console.log(`📁 API Documentation available at http://localhost:${PORT}/api/health`);
  });
}

module.exports = app;
