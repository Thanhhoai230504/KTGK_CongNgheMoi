const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const bookRoutes = require('./routes/bookRoutes');
const healthRoutes = require('./routes/healthRoutes');
const aboutRoutes = require('./routes/aboutRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Environment Variables
const PORT = process.env.PORT || 5000;
const DB_HOST = process.env.DB_HOST || 'mongodb://localhost:27017/bookshelf';
const APP_NAME = process.env.APP_NAME || 'BookShelf';

// Connect to MongoDB
mongoose.connect(DB_HOST)
  .then(() => {
    console.log(`[${APP_NAME}] Connected to MongoDB successfully`);
  })
  .catch((err) => {
    console.error(`[${APP_NAME}] MongoDB connection error:`, err.message);
  });

// Routes
app.use('/api/books', bookRoutes);
app.use('/', healthRoutes);
app.use('/api', aboutRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: `Welcome to ${APP_NAME} API`,
    version: '1.0.0',
    endpoints: {
      books: '/api/books',
      health: '/health',
      about: '/api/about'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`[${APP_NAME}] Server is running on port ${PORT}`);
});

module.exports = app;
