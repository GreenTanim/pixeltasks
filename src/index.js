require('dotenv').config();
const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Import routes
const routes = require('../routes');

app.use('/api', routes);
// Routes
app.get('/', (req, res) => {
  res.send('Welcome to the bot!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

module.exports = app;