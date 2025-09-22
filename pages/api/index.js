const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Import routes
const miningRoutes = require('./mining');

app.use('/mining', miningRoutes);

app.get('/', (req, res) => {
  res.send('API is working');
});

module.exports = app;